import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAuthStore } from '@/store/useAuthStore.js'
import {
  buildDashboardStats,
  getApiErrorMessage,
  getGreetingName,
  mapGroupsPreview,
  mapRecentExams,
  mapRecentUsers,
} from '../mappers/dashboardAnalyticsMapper.js'
import {
  fetchDashboardAnalytics,
  fetchDashboardExamOverview,
  fetchDashboardOperationalStats,
} from '../services/dashboardAnalyticsService.js'

const EMPTY_OPERATIONAL = {
  totalUsers: 0,
  activeUsers: 0,
  activeGroups: 0,
  users: [],
  cohorts: [],
}

const EMPTY_ANALYTICS = {
  totalFinalizedResults: 0,
  averagePercentage: 0,
}

const EMPTY_EXAM_OVERVIEW = {
  exams: [],
  ongoingTests: 0,
}

export function useDashboardAnalytics() {
  const user = useAuthStore((state) => state.user)
  const [operational, setOperational] = useState(EMPTY_OPERATIONAL)
  const [analytics, setAnalytics] = useState(EMPTY_ANALYTICS)
  const [examOverview, setExamOverview] = useState(EMPTY_EXAM_OVERVIEW)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const loadDashboard = useCallback(async () => {
    setIsLoading(true)
    setError('')

    const [operationalResult, analyticsResult, examOverviewResult] = await Promise.allSettled([
      fetchDashboardOperationalStats(),
      fetchDashboardAnalytics(),
      fetchDashboardExamOverview(),
    ])

    const errors = []

    if (operationalResult.status === 'fulfilled') {
      setOperational(operationalResult.value)
    } else {
      setOperational(EMPTY_OPERATIONAL)
      errors.push(
        getApiErrorMessage(
          operationalResult.reason,
          'تعذر تحميل إحصائيات المستخدمين والمجموعات.',
        ),
      )
    }

    if (analyticsResult.status === 'fulfilled') {
      setAnalytics(analyticsResult.value)
    } else {
      setAnalytics(EMPTY_ANALYTICS)
      errors.push(
        getApiErrorMessage(analyticsResult.reason, 'تعذر تحميل إحصائيات التحليلات.'),
      )
    }

    if (examOverviewResult.status === 'fulfilled') {
      setExamOverview(examOverviewResult.value)
    } else {
      setExamOverview(EMPTY_EXAM_OVERVIEW)
      errors.push(
        getApiErrorMessage(examOverviewResult.reason, 'تعذر تحميل الاختبارات والجلسات الجارية.'),
      )
    }

    setError(errors.join(' '))
    setIsLoading(false)
  }, [])

  useEffect(() => {
    loadDashboard()
  }, [loadDashboard])

  const stats = useMemo(
    () =>
      buildDashboardStats({
        operational,
        analytics,
        ongoingTests: examOverview.ongoingTests,
      }),
    [operational, analytics, examOverview.ongoingTests],
  )

  const recentUsers = useMemo(
    () => mapRecentUsers(operational.users),
    [operational.users],
  )

  const recentExams = useMemo(
    () => mapRecentExams(examOverview.exams),
    [examOverview.exams],
  )

  const groups = useMemo(
    () => mapGroupsPreview(operational.cohorts),
    [operational.cohorts],
  )

  return {
    greetingName: getGreetingName(user),
    stats,
    recentUsers,
    recentExams,
    groups,
    isLoading,
    error,
    refetch: loadDashboard,
  }
}
