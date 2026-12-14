import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { get } from '@/common/services/apiClient.js'
import { listExams } from '../../exams/services/examService.js'
import { mapCohortListFromApi } from '../../groups/mappers/cohortMapper.js'
import { listExamSessions } from '../../test-sessions/services/examSessionAdminService.js'
import { mapUserListFromApi } from '../../users/mappers/userMapper.js'
import {
  mapDashboardAnalyticsFromApi,
  mapDashboardOperationalFromLists,
} from '../mappers/dashboardAnalyticsMapper.js'

async function fetchAllUsers() {
  const perPage = 100
  const firstResponse = await get(ENDPOINTS.TENANT.USERS.LIST, {
    params: { page: 1, per_page: perPage },
  })

  let users = mapUserListFromApi(firstResponse.data)
  const lastPage = firstResponse.data?.meta?.last_page ?? 1

  if (lastPage > 1) {
    for (let page = 2; page <= lastPage; page += 1) {
      const response = await get(ENDPOINTS.TENANT.USERS.LIST, {
        params: { page, per_page: perPage },
      })
      users = [...users, ...mapUserListFromApi(response.data)]
    }
  }

  return {
    users,
    totalUsers: firstResponse.data?.meta?.total ?? users.length,
  }
}

export async function fetchDashboardOperationalStats() {
  const [usersResult, cohortsResponse] = await Promise.all([
    fetchAllUsers(),
    get(ENDPOINTS.TENANT.COHORTS.LIST),
  ])

  const cohorts = mapCohortListFromApi(cohortsResponse.data)

  return {
    ...mapDashboardOperationalFromLists({
      users: usersResult.users,
      totalUsers: usersResult.totalUsers,
      cohorts,
    }),
    users: usersResult.users,
    cohorts,
  }
}

export async function fetchDashboardExamOverview() {
  const [examsResult, sessionsResult] = await Promise.allSettled([
    listExams(),
    listExamSessions({ status: 'in_progress', perPage: 1 }),
  ])

  if (examsResult.status !== 'fulfilled' && sessionsResult.status !== 'fulfilled') {
    throw examsResult.reason ?? sessionsResult.reason
  }

  return {
    exams: examsResult.status === 'fulfilled' ? examsResult.value : [],
    ongoingTests:
      sessionsResult.status === 'fulfilled'
        ? sessionsResult.value.meta?.total ?? sessionsResult.value.items?.length ?? 0
        : 0,
  }
}

export async function fetchDashboardAnalytics() {
  const response = await get(ENDPOINTS.TENANT.ANALYTICS.DASHBOARD)
  return mapDashboardAnalyticsFromApi(response.data)
}
