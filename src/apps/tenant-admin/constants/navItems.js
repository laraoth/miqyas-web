import { t } from '@/common/i18n/t.js'

export const TENANT_ADMIN_NAV_ITEMS = [
  {
    key: 'dashboard',
    labelKey: 'nav.analyticsDashboard',
    path: '/tenant-admin',
    end: true,
  },
  {
    key: 'users',
    labelKey: 'nav.user',
    path: '/tenant-admin/users',
  },
  {
    key: 'roles',
    labelKey: 'nav.role',
    path: '/tenant-admin/roles',
  },
  {
    key: 'security-policies',
    labelKey: 'nav.securityPolicy',
    path: '/tenant-admin/security-policies',
  },
  {
    key: 'groups',
    labelKey: 'nav.cohorts',
    path: '/tenant-admin/groups',
  },
  {
    key: 'competencies',
    labelKey: 'nav.competency',
    path: '/tenant-admin/competencies',
  },
  {
    key: 'questions',
    labelKey: 'nav.questionBank',
    path: '/tenant-admin/questions',
  },
  {
    key: 'question-categories',
    labelKey: 'nav.categoryQuestionBank',
    path: '/tenant-admin/question-categories',
  },
  {
    key: 'exams',
    labelKey: 'nav.examEngine',
    path: '/tenant-admin/exams',
  },
  {
    key: 'test-sessions',
    labelKey: 'nav.examSession',
    path: '/tenant-admin/test-sessions',
  },
  {
    key: 'penalty-rules',
    labelKey: 'nav.penaltyRules',
    path: '/tenant-admin/penalty-rules',
  },
  {
    key: 'results',
    labelKey: 'nav.assessmentResults',
    path: '/tenant-admin/results',
  },
  {
    key: 'certificates',
    labelKey: 'nav.certificates',
    path: '/tenant-admin/certificates',
  },
  {
    key: 'workflows',
    labelKey: 'nav.approvalWorkflow',
    path: '/tenant-admin/workflows',
  },
  {
    key: 'account',
    labelKey: 'nav.identity',
    path: '/tenant-admin/account',
  },
]

export function resolveTenantAdminPageTitle(pathname) {
  const normalizedPath =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname

  if (/^\/tenant-admin\/users\/[^/]+$/.test(normalizedPath)) {
    return t('nav.userDetails')
  }

  if (/^\/tenant-admin\/exams\/[^/]+$/.test(normalizedPath)) {
    return t('nav.examDetails')
  }

  const match = [...TENANT_ADMIN_NAV_ITEMS]
    .sort((a, b) => b.path.length - a.path.length)
    .find((item) => {
      if (item.end) {
        return normalizedPath === item.path
      }

      return (
        normalizedPath === item.path ||
        normalizedPath.startsWith(`${item.path}/`)
      )
    })

  return match ? t(match.labelKey) : t('nav.analyticsDashboard')
}

export function resolveTenantAdminBreadcrumbs(pathname) {
  const normalizedPath =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname

  if (/^\/tenant-admin\/users\/[^/]+$/.test(normalizedPath)) {
    return {
      title: t('nav.userDetails'),
      isHome: false,
      homeLabel: t('nav.home'),
      homePath: '/tenant-admin',
      parentLabel: t('nav.users'),
      parentPath: '/tenant-admin/users',
    }
  }

  if (/^\/tenant-admin\/exams\/[^/]+$/.test(normalizedPath)) {
    return {
      title: t('nav.examDetails'),
      isHome: false,
      homeLabel: t('nav.home'),
      homePath: '/tenant-admin',
      parentLabel: t('nav.examEngine'),
      parentPath: '/tenant-admin/exams',
    }
  }

  const title = resolveTenantAdminPageTitle(pathname)
  const isHome =
    pathname === '/tenant-admin' || pathname === '/tenant-admin/'

  return {
    title,
    isHome,
    homeLabel: t('nav.home'),
    homePath: '/tenant-admin',
  }
}
