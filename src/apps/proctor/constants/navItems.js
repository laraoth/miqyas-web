import { t } from '@/common/i18n/t.js'

export const PROCTOR_NAV_ITEMS = [
  {
    key: 'live',
    labelKey: 'nav.proctoring',
    path: '/proctor/sessions',
    end: true,
  },
  {
    key: 'terminated',
    labelKey: 'nav.terminated',
    path: '/proctor/terminated',
  },
  {
    key: 'account',
    labelKey: 'nav.identity',
    path: '/proctor/account',
  },
]

export function resolveProctorPageTitle(pathname) {
  const normalizedPath =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname

  const match = [...PROCTOR_NAV_ITEMS]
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

  return match ? t(match.labelKey) : t('nav.proctoring')
}

export function resolveProctorBreadcrumbs(pathname) {
  const title = resolveProctorPageTitle(pathname)
  const isHome =
    pathname === '/proctor' ||
    pathname === '/proctor/' ||
    pathname === '/proctor/sessions' ||
    pathname === '/proctor/sessions/'

  return {
    title,
    isHome,
    homeLabel: t('nav.home'),
    homePath: '/proctor/sessions',
  }
}
