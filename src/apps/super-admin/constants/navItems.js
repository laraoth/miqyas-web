import { t } from '@/common/i18n/t.js'

export const SUPER_ADMIN_NAV_ITEMS = [
  {
    key: 'organizations',
    labelKey: 'nav.centralTenant',
    path: '/super-admin/organizations',
  },
  {
    key: 'system-status',
    labelKey: 'nav.system',
    path: '/super-admin/system-status',
  },
  {
    key: 'account',
    labelKey: 'nav.identity',
    path: '/super-admin/account',
  },
]

export function resolveSuperAdminPageTitle(pathname) {
  const normalizedPath =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname

  const match = [...SUPER_ADMIN_NAV_ITEMS]
    .sort((a, b) => b.path.length - a.path.length)
    .find(
      (item) =>
        normalizedPath === item.path ||
        normalizedPath.startsWith(`${item.path}/`),
    )

  return match ? t(match.labelKey) : t('nav.centralTenant')
}

export function resolveSuperAdminBreadcrumbs(pathname) {
  const normalizedPath =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname

  const organizationDetailsMatch = normalizedPath.match(
    /^\/super-admin\/organizations\/([^/]+)$/,
  )

  if (organizationDetailsMatch) {
    return {
      title: t('nav.centralTenantDetails'),
      isHome: false,
      homeLabel: t('nav.home'),
      homePath: '/super-admin/organizations',
      parentLabel: t('nav.centralTenant'),
      parentPath: '/super-admin/organizations',
    }
  }

  const title = resolveSuperAdminPageTitle(pathname)
  const isHome =
    normalizedPath === '/super-admin/organizations' ||
    normalizedPath === '/super-admin'

  return {
    title,
    isHome,
    homeLabel: t('nav.home'),
    homePath: '/super-admin/organizations',
  }
}
