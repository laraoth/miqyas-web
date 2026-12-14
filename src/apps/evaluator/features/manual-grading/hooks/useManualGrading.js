import { useCallback, useEffect, useMemo, useState } from 'react'
import { listExams } from '@/apps/tenant-admin/features/exams/services/examService.js'
import { listExamSessions } from '@/apps/tenant-admin/features/test-sessions/services/examSessionAdminService.js'
import { listUsers } from '@/apps/tenant-admin/features/users/services/userService.js'
import { useAuthStore } from '@/store/useAuthStore.js'
import { mapPool } from '@/common/utils/asyncPool.js'
import {
  completedMatchesFilters,
  computeManualGradingStats,
  getTodayLabel,
  pendingMatchesFilters,
} from '../constants/manualGradingData.js'
import {
  getApiErrorMessage,
  mapCompletedEvaluationFromPending,
} from '../mappers/evaluationMapper.js'
import {
  listPendingEvaluations,
  enrichPendingEvaluations,
  scoreEvaluation as scoreEvaluationRequest,
} from '../services/evaluationService.js'

const COMPLETED_KEY = 'eae.completedEvaluations'

function readCompleted() {
  try {
    const parsed = JSON.parse(sessionStorage.getItem(COMPLETED_KEY) || '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeCompleted(items) {
  sessionStorage.setItem(COMPLETED_KEY, JSON.stringify(items))
}

function sessionContext(session, exams, users) {
  const exam = exams.find((item) => item.id === session.assessmentId)
  const user = users.find((item) => item.id === session.userId)

  return {
    sessionId: session.id,
    examId: session.assessmentId ?? null,
    examName: exam?.name || session.assessmentName || null,
    candidateId: session.userId ?? null,
    candidateName: user?.name || session.userName || null,
  }
}

export function useManualGrading() {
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
  const [pendingEvaluations, setPendingEvaluations] = useState([])
  const [completedEvaluations, setCompletedEvaluations] = useState(() => readCompleted())
  const [exams, setExams] = useState([])
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [examFilter, setExamFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const fetchPending = useCallback(async () => {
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

      const pendingResults = await mapPool(
        sessionsResult.value.items,
        (session) =>
          listPendingEvaluations(session.id, sessionContext(session, nextExams, nextUsers)),
        3,
      )

      const pending = pendingResults.flatMap((result) =>
        result.status === 'fulfilled' ? result.value : [],
      )
      setPendingEvaluations(await enrichPendingEvaluations(pending))
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل التقييمات المعلّقة.'))
      setPendingEvaluations([])
    } finally {
      setIsLoading(false)
    }
  }, [examFilter])

  useEffect(() => {
    fetchPending()
  }, [fetchPending])

  const examFilterOptions = useMemo(
    () => [
      { value: 'all', label: 'كل الاختبارات' },
      ...exams.map((exam) => ({ value: exam.id, label: exam.name })),
    ],
    [exams],
  )

  const filters = { searchQuery, examFilter, statusFilter }

  const filteredPending = useMemo(
    () => pendingEvaluations.filter((item) => pendingMatchesFilters(item, filters)),
    [pendingEvaluations, searchQuery, examFilter, statusFilter],
  )

  const filteredCompleted = useMemo(
    () => completedEvaluations.filter((item) => completedMatchesFilters(item, filters)),
    [completedEvaluations, searchQuery, examFilter],
  )

  const stats = useMemo(
    () => computeManualGradingStats(pendingEvaluations, completedEvaluations),
    [pendingEvaluations, completedEvaluations],
  )

  const scoreEvaluation = useCallback(
    async (evaluation, form) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await scoreEvaluationRequest(evaluation.id, form, evaluation)
        const completed = mapCompletedEvaluationFromPending(evaluation, form, {
          evaluatorName: currentUserName,
          gradedAt: getTodayLabel(),
        })

        setPendingEvaluations((current) => current.filter((item) => item.id !== evaluation.id))
        setCompletedEvaluations((current) => {
          const next = [completed, ...current.filter((item) => item.id !== evaluation.id)]
          writeCompleted(next)
          return next
        })

        if (evaluation.sessionId) {
          const refreshed = await listPendingEvaluations(evaluation.sessionId, {
            sessionId: evaluation.sessionId,
            examId: evaluation.examId,
            examName: evaluation.examName,
            candidateId: evaluation.candidateId,
            candidateName: evaluation.candidateName,
          }).catch(() => null)

          if (refreshed) {
            const enriched = await enrichPendingEvaluations(refreshed)
            setPendingEvaluations((current) => {
              const without = current.filter((item) => item.sessionId !== evaluation.sessionId)
              return [...enriched, ...without]
            })
          }
        }

        setSuccessMessage('تم حفظ التقييم. إذا كان آخر بند معلّق، النتيجة النهائية تصير جاهزة فوراً.')
        return completed
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر حفظ التقييم.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [currentUserName],
  )

  return {
    pendingEvaluations: filteredPending,
    completedEvaluations: filteredCompleted,
    allPendingCount: pendingEvaluations.length,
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
    statusFilter,
    setStatusFilter,
    scoreEvaluation,
    refetch: fetchPending,
  }
}
