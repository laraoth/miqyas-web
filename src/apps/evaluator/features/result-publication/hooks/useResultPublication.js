import { useCallback, useEffect, useMemo, useState } from 'react'
import { listExams } from '@/apps/tenant-admin/features/exams/services/examService.js'
import { listExamSessions } from '@/apps/tenant-admin/features/test-sessions/services/examSessionAdminService.js'
import { listUsers } from '@/apps/tenant-admin/features/users/services/userService.js'
import { useAuthStore } from '@/store/useAuthStore.js'
import { mapPool } from '@/common/utils/asyncPool.js'
import {
  computeResultPublicationStats,
  getTodayLabel,
  sessionMatchesFilters,
} from '../constants/resultPublicationData.js'
import { getApiErrorMessage } from '../mappers/resultPublicationMapper.js'
import {
  getSessionResult,
  publishSessionResult as publishSessionResultRequest,
} from '../services/resultPublicationService.js'

export function useResultPublication() {
  const currentUserName = useAuthStore((state) => {
    const user = state.user
    return (
      user?.name ||
      user?.fullName ||
      [user?.firstName, user?.lastName].filter(Boolean).join(' ').trim() ||
      user?.email ||
      'المقيّم'
    )
  })

  const [sessions, setSessions] = useState([])
  const [exams, setExams] = useState([])
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [examFilter, setExamFilter] = useState('all')
  const [publicationStatusFilter, setPublicationStatusFilter] = useState('all')

  const resolveContext = useCallback(
    (sessionLike = {}) => {
      const examId = sessionLike.examId ?? sessionLike.exam_id ?? sessionLike.assessmentId
      const candidateId = sessionLike.candidateId ?? sessionLike.candidate_id ?? sessionLike.userId
      const publishedByUserId = sessionLike.publishedByUserId
      const exam = exams.find((item) => item.id === examId)
      const user = users.find((item) => item.id === candidateId)
      const publisher = users.find((item) => item.id === publishedByUserId)
      return {
        examId,
        examName: exam?.name ?? sessionLike.examName ?? sessionLike.assessmentName ?? null,
        candidateId,
        candidateName: user?.name ?? sessionLike.candidateName ?? sessionLike.userName ?? null,
        publishedByName: publisher?.name ?? sessionLike.publishedBy ?? null,
      }
    },
    [exams, users],
  )

  const fetchResults = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const [examsResult, usersResult, sessionsResult] = await Promise.allSettled([
        listExams(),
        listUsers(),
        listExamSessions({
          status: 'completed',
          examId: examFilter !== 'all' ? examFilter : undefined,
          perPage: 50,
        }),
      ])

      const nextExams = examsResult.status === 'fulfilled' ? examsResult.value : []
      const nextUsers = usersResult.status === 'fulfilled' ? usersResult.value : []
      setExams(nextExams)
      setUsers(nextUsers)

      if (sessionsResult.status !== 'fulfilled') {
        throw sessionsResult.reason
      }

      const resultLoads = await mapPool(
        sessionsResult.value.items,
        (session) => {
          const exam = nextExams.find((item) => item.id === session.assessmentId)
          const user = nextUsers.find((item) => item.id === session.userId)

          return getSessionResult(session.id, {
            sessionId: session.id,
            examId: session.assessmentId,
            examName: exam?.name || session.assessmentName,
            candidateId: session.userId,
            candidateName: user?.name || session.userName,
            submittedAt: session.endedAt,
          })
        },
        3,
      )

      setSessions(
        resultLoads
          .filter((result) => result.status === 'fulfilled' && result.value?.id)
          .map((result) => result.value),
      )
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل نتائج الجلسات المكتملة.'))
      setSessions([])
    } finally {
      setIsLoading(false)
    }
  }, [examFilter])

  useEffect(() => {
    fetchResults()
  }, [fetchResults])

  const examFilterOptions = useMemo(
    () => [
      { value: 'all', label: 'كل الاختبارات' },
      ...exams.map((exam) => ({ value: exam.id, label: exam.name })),
    ],
    [exams],
  )

  const readySessions = useMemo(
    () => sessions.filter((session) => session.publicationStatus !== 'published'),
    [sessions],
  )

  const publishedSessions = useMemo(
    () => sessions.filter((session) => session.publicationStatus === 'published'),
    [sessions],
  )

  const filters = { searchQuery, examFilter, publicationStatusFilter }

  const filteredReady = useMemo(
    () => readySessions.filter((session) => sessionMatchesFilters(session, filters)),
    [readySessions, searchQuery, examFilter, publicationStatusFilter],
  )

  const filteredPublished = useMemo(
    () =>
      publishedSessions.filter((session) => {
        if (publicationStatusFilter !== 'all' && publicationStatusFilter !== 'published') {
          return false
        }
        return sessionMatchesFilters(session, filters)
      }),
    [publishedSessions, searchQuery, examFilter, publicationStatusFilter],
  )

  const stats = useMemo(
    () => computeResultPublicationStats(readySessions, publishedSessions),
    [readySessions, publishedSessions],
  )

  const publishSession = useCallback(
    async (sessionId) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        const current = sessions.find((item) => item.id === sessionId)
        let published = await publishSessionResultRequest(sessionId, resolveContext(current))
        published = {
          ...published,
          publishedBy: currentUserName || published.publishedBy,
          publishedAt: published.publishedAt || getTodayLabel(),
          publicationStatus: 'published',
          canPublish: false,
        }

        setSessions((currentSessions) => {
          const without = currentSessions.filter((item) => item.id !== sessionId)
          return [published, ...without]
        })
        setSuccessMessage('تم نشر النتيجة. صارت متاحة بعد هالخطوة.')
        return published
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر نشر النتيجة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [currentUserName, resolveContext, sessions],
  )

  return {
    readySessions: filteredReady,
    publishedSessions: filteredPublished,
    readyPublishCount: readySessions.filter((session) => session.canPublish).length,
    stats,
    examFilterOptions,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    searchQuery,
    setSearchQuery,
    examFilter,
    setExamFilter,
    publicationStatusFilter,
    setPublicationStatusFilter,
    publishSession,
    refetch: fetchResults,
  }
}
