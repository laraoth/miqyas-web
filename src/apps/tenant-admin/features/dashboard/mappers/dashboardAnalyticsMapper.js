import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'

function formatNumber(value) {
  return new Intl.NumberFormat('ar-SA').format(Number(value) || 0)
}

function formatPercentage(value) {
  const number = Number(value) || 0
  return new Intl.NumberFormat('ar-SA', {
    maximumFractionDigits: 1,
    minimumFractionDigits: number % 1 === 0 ? 0 : 1,
  }).format(number)
}

export function mapDashboardAnalyticsFromApi(payload) {
  const data = payload?.data ?? payload ?? {}

  return {
    totalFinalizedResults: data.total_finalized_results ?? 0,
    averagePercentage: data.average_percentage ?? 0,
  }
}

export function mapDashboardOperationalFromLists({ users = [], totalUsers, cohorts = [] }) {
  return {
    totalUsers: totalUsers ?? users.length,
    activeUsers: users.filter((user) => user.status === 'active').length,
    activeGroups: cohorts.filter((cohort) => cohort.status === 'active').length,
  }
}

export function buildOperationalDashboardStats(operational) {
  return [
    {
      key: 'total-users',
      label: 'إجمالي المستخدمين',
      value: formatNumber(operational.totalUsers),
      icon: 'totalUsers',
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      source: 'api',
    },
    {
      key: 'active-users',
      label: 'المستخدمين النشطين',
      value: formatNumber(operational.activeUsers),
      icon: 'activeUsers',
      iconBg: 'bg-[#F0FDFA]',
      iconColor: 'text-[#14B8A6]',
      source: 'api',
    },
    {
      key: 'active-groups',
      label: 'المجموعات النشطة',
      value: formatNumber(operational.activeGroups),
      icon: 'activeGroups',
      iconBg: 'bg-[#FAF5FF]',
      iconColor: 'text-[#9333EA]',
      source: 'api',
    },
  ]
}

export function buildApiDashboardStats(analytics) {
  return [
    {
      key: 'finalized-results',
      label: 'النتائج المعتمدة',
      value: formatNumber(analytics.totalFinalizedResults),
      icon: 'finalizedResults',
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      source: 'api',
    },
    {
      key: 'average-percentage',
      label: 'متوسط النسبة المئوية',
      value: `${formatPercentage(analytics.averagePercentage)}%`,
      icon: 'averagePercentage',
      iconBg: 'bg-[#F0FDFA]',
      iconColor: 'text-[#14B8A6]',
      source: 'api',
    },
  ]
}

export function buildOngoingTestsStat(ongoingTests = 0) {
  return {
    key: 'ongoing-tests',
    label: 'الاختبارات الجارية',
    value: formatNumber(ongoingTests),
    icon: 'ongoingTests',
    iconBg: 'bg-[#FFF7ED]',
    iconColor: 'text-[#EA580C]',
    source: 'api',
  }
}

export function buildDashboardStats({ operational, analytics, ongoingTests = 0 }) {
  return [
    ...buildOperationalDashboardStats(operational),
    buildOngoingTestsStat(ongoingTests),
    ...buildApiDashboardStats(analytics),
  ]
}

const RECENT_USERS_LIMIT = 5
const RECENT_EXAMS_LIMIT = 5
const GROUPS_PREVIEW_LIMIT = 4

export function getGreetingName(user) {
  const composed = [user?.firstName, user?.lastName].filter(Boolean).join(' ').trim()
  const fullName = user?.name || user?.fullName || composed || ''

  if (fullName && !fullName.includes('@')) {
    return fullName.split(/\s+/)[0] || fullName
  }

  return 'المسؤول'
}

export function mapRecentUsers(users = []) {
  return [...users]
    .sort((a, b) => {
      const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0
      const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0
      return bTime - aTime
    })
    .slice(0, RECENT_USERS_LIMIT)
    .map((user) => ({
      id: user.id,
      name: user.name || '—',
      email: user.email || '—',
      role: user.systemRole || user.userTypeLabel || '—',
      status: user.status === 'active' ? 'active' : 'inactive',
    }))
}

export function mapRecentExams(exams = []) {
  return exams.slice(0, RECENT_EXAMS_LIMIT).map((exam) => ({
    id: exam.id,
    name: exam.name,
    status: exam.status || (exam.isPublished ? 'published' : 'draft'),
    publishedAt: exam.publishedAt || exam.createdAt || '—',
  }))
}

export function mapGroupsPreview(cohorts = []) {
  return cohorts.slice(0, GROUPS_PREVIEW_LIMIT).map((cohort) => ({
    id: cohort.id,
    name: cohort.name,
    memberCount: cohort.memberCount ?? 0,
    status: cohort.status === 'inactive' ? 'inactive' : 'active',
  }))
}

export function getApiErrorMessage(error, fallback = 'حدث خطأ غير متوقع. حاول مرة أخرى.') {
  return resolveApiErrorMessage(error, fallback)
}
