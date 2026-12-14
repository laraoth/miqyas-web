import { useCallback, useEffect, useMemo, useState } from 'react'
import { getApiErrorMessage } from '@/apps/evaluator/features/result-publication/mappers/resultPublicationMapper.js'
import { ensureSessionCertificate } from '@/apps/tenant-admin/features/certificates/services/certificateService.js'
import { getApiErrorMessage as getCertificateErrorMessage } from '@/apps/tenant-admin/features/certificates/mappers/certificateMapper.js'
import {
  getSessionResult,
  publishSessionResult as publishSessionResultRequest,
} from '@/apps/evaluator/features/result-publication/services/resultPublicationService.js'
import { listExams } from '@/apps/tenant-admin/features/exams/services/examService.js'
import { listExamSessions } from '@/apps/tenant-admin/features/test-sessions/services/examSessionAdminService.js'
import { listUsers } from '@/apps/tenant-admin/features/users/services/userService.js'
import { useAuthStore } from '@/store/useAuthStore.js'
import { mapPool } from '@/common/utils/asyncPool.js'
import {
  computeResultsStats,
  getTodayLabel,
  resultMatchesFilters,
} from '../constants/resultsData.js'

export function useResults() {
  const currentUserName = useAuthStore((state) => {
    const user = state.user
    return (
      user?.name ||
      user?.fullName ||
      [user?.firstName, user?.lastName].filter(Boolean).join(' ').trim() ||
      user?.email ||
      'مدير المؤسسة'
    )
  })

  const [results, setResults] = useState([])
  const [exams, setExams] = useState([])
  const [users, setUsers] = useState([])
  const [pagination, setPagination] = useState({
    page: 1,
    perPage: 50,
    total: 0,
    lastPage: 1,
  })
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [examFilter, setExamFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)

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
    setSuccessMessage('')

    try {
      const [examsResult, usersResult, sessionsResult] = await Promise.allSettled([
        listExams(),
        listUsers(),
        listExamSessions({
          status: 'completed',
          examId: examFilter !== 'all' ? examFilter : undefined,
          page,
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

      const { items, meta } = sessionsResult.value
      setPagination({
        page: meta.page ?? page,
        perPage: meta.perPage ?? 50,
        total: meta.total ?? items.length,
        lastPage: meta.lastPage ?? 1,
      })

      const resultLoads = await mapPool(
        items,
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

      setResults(
        resultLoads
          .filter((result) => result.status === 'fulfilled' && result.value?.id)
          .map((result) => result.value),
      )
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل نتائج الجلسات المكتملة.'))
      setResults([])
    } finally {
      setIsLoading(false)
    }
  }, [examFilter, page])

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

  const filteredResults = useMemo(
    () => results.filter((result) => resultMatchesFilters(result, searchQuery, statusFilter)),
    [results, searchQuery, statusFilter],
  )

  const stats = useMemo(() => computeResultsStats(results), [results])

  const handleExamFilterChange = useCallback((value) => {
    setExamFilter(value)
    setPage(1)
  }, [])

  const publishResult = useCallback(
    async (sessionId) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        const current = results.find((item) => item.id === sessionId)
        let published = await publishSessionResultRequest(sessionId, resolveContext(current))
        published = {
          ...published,
          publishedBy: currentUserName || published.publishedBy,
          publishedAt: published.publishedAt || getTodayLabel(),
          publicationStatus: 'published',
          canPublish: false,
        }

        setResults((currentResults) =>
          currentResults.map((item) => (item.id === sessionId ? published : item)),
        )
        setSuccessMessage('تم نشر النتيجة. صارت متاحة للمرشح بعد هالخطوة.')
        return published
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر نشر النتيجة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [currentUserName, resolveContext, results],
  )

  const downloadCertificate = useCallback(async (sessionId) => {
    setIsSubmitting(true)
    setError('')
    setSuccessMessage('')

    try {
      await ensureSessionCertificate(sessionId)
      setSuccessMessage('تم تنزيل الشهادة. إذا ما كانت صادرة، تم إصدارها مع التنزيل.')
      return true
    } catch (requestError) {
      const message = getCertificateErrorMessage(requestError, 'تعذر إصدار أو تنزيل الشهادة.')
      setError(message)
      throw new Error(message)
    } finally {
      setIsSubmitting(false)
    }
  }, [])

  return {
    results: filteredResults,
    stats,
    examFilterOptions,
    pagination,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    searchQuery,
    setSearchQuery,
    examFilter,
    setExamFilter: handleExamFilterChange,
    statusFilter,
    setStatusFilter,
    page,
    setPage,
    publishResult,
    downloadCertificate,
    refetch: fetchResults,
  }
}
