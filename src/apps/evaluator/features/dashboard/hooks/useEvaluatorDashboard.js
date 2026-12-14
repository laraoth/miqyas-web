import { useCallback, useEffect, useMemo, useState } from 'react'
import { listCompetencyTree } from '@/apps/tenant-admin/features/competencies/services/competencyService.js'
import { listExams } from '@/apps/tenant-admin/features/exams/services/examService.js'
import { listCategoryTree } from '@/apps/tenant-admin/features/question-categories/services/categoryService.js'
import { listQuestions } from '@/apps/tenant-admin/features/questions/services/questionService.js'
import { listExamSessions } from '@/apps/tenant-admin/features/test-sessions/services/examSessionAdminService.js'
import { useAuthStore } from '@/store/useAuthStore.js'
import { listPendingEvaluations } from '../../manual-grading/services/evaluationService.js'
import { PENDING_PREVIEW_LIMIT } from '../constants/dashboardData.js'
import {
  buildDashboardStats,
  buildPublicationSegments,
  getApiErrorMessage,
  getEvaluatorGreetingName,
  mapRecentExams,
  sessionContext,
} from '../mappers/evaluatorDashboardMapper.js'
import { mapPool } from '@/common/utils/asyncPool.js'

export function useEvaluatorDashboard() {
  const user = useAuthStore((state) => state.user)
  const [counts, setCounts] = useState({
    totalCategories: 0,
    totalQuestions: 0,
    totalCompetencies: 0,
    totalExams: 0,
    pendingGrading: 0,
  })
  const [pendingEvaluations, setPendingEvaluations] = useState([])
  const [recentExams, setRecentExams] = useState([])
  const [publicationCounts, setPublicationCounts] = useState({ published: 0, pending: 0 })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const loadDashboard = useCallback(async () => {
    setIsLoading(true)
    setError('')

    const [
      categoriesResult,
      questionsResult,
      competenciesResult,
      examsResult,
      sessionsResult,
    ] = await Promise.allSettled([
      listCategoryTree(),
      listQuestions({ page: 1, perPage: 1 }),
      listCompetencyTree(),
      listExams(),
      listExamSessions({ status: 'completed', perPage: 15 }),
    ])

    const errors = []
    const exams = examsResult.status === 'fulfilled' ? examsResult.value : []

    if (categoriesResult.status !== 'fulfilled') {
      errors.push(getApiErrorMessage(categoriesResult.reason, 'تعذر تحميل الفئات.'))
    }
    if (questionsResult.status !== 'fulfilled') {
      errors.push(getApiErrorMessage(questionsResult.reason, 'تعذر تحميل الأسئلة.'))
    }
    if (competenciesResult.status !== 'fulfilled') {
      errors.push(getApiErrorMessage(competenciesResult.reason, 'تعذر تحميل الكفاءات.'))
    }
    if (examsResult.status !== 'fulfilled') {
      errors.push(getApiErrorMessage(examsResult.reason, 'تعذر تحميل الاختبارات.'))
    }
    if (sessionsResult.status !== 'fulfilled') {
      errors.push(getApiErrorMessage(sessionsResult.reason, 'تعذر تحميل الجلسات المكتملة.'))
    }

    setRecentExams(mapRecentExams(exams))

    let pendingItems = []
    let unpublished = 0

    if (sessionsResult.status === 'fulfilled') {
      const sessions = sessionsResult.value.items ?? []
      unpublished = sessionsResult.value.meta?.total ?? sessions.length

      const pendingResults = await mapPool(
        sessions,
        (session) => listPendingEvaluations(session.id, sessionContext(session, exams, [])),
        2,
      )

      pendingItems = pendingResults.flatMap((result) =>
        result.status === 'fulfilled' ? result.value : [],
      )
    }

    setPendingEvaluations(pendingItems)
    setPublicationCounts({ published: 0, pending: unpublished })
    setCounts({
      totalCategories: categoriesResult.status === 'fulfilled' ? categoriesResult.value.length : 0,
      totalQuestions:
        questionsResult.status === 'fulfilled' ? questionsResult.value.meta?.total ?? 0 : 0,
      totalCompetencies:
        competenciesResult.status === 'fulfilled' ? competenciesResult.value.length : 0,
      totalExams: exams.length,
      pendingGrading: pendingItems.length,
    })
    setError(errors.join(' '))
    setIsLoading(false)
  }, [])

  useEffect(() => {
    loadDashboard()
  }, [loadDashboard])

  const stats = useMemo(() => buildDashboardStats(counts), [counts])
  const publicationSegments = useMemo(
    () => buildPublicationSegments(publicationCounts),
    [publicationCounts],
  )

  return {
    greetingName: getEvaluatorGreetingName(user),
    stats,
    pendingEvaluations: pendingEvaluations.slice(0, PENDING_PREVIEW_LIMIT),
    recentExams,
    publicationSegments,
    isLoading,
    error,
    refetch: loadDashboard,
  }
}
