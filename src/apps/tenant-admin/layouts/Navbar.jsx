import { Link, useLocation } from 'react-router-dom'
import { useUIStore } from '@/store/useUIStore.js'
import { cn } from '@/common/utils/cn.js'
import { useT } from '@/common/i18n/useT.js'
import { resolveTenantAdminBreadcrumbs } from '../constants/navItems.js'
import { BellIcon, MenuIcon, SearchIcon } from './icons.jsx'

export default function Navbar({ className }) {
  const t = useT()
  const location = useLocation()
  const toggleSidebar = useUIStore((state) => state.toggleSidebar)
  const { title, isHome, homeLabel, homePath, parentLabel, parentPath } =
    resolveTenantAdminBreadcrumbs(location.pathname)
  return (
    <header
      className={cn(
        'sticky top-0 z-20 flex h-10 shrink-0 items-center justify-between gap-3',
        'bg-bg-surface px-4 sm:px-6',
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <button
          type="button"
          onClick={toggleSidebar}
          className={cn(
            'inline-flex size-8 shrink-0 items-center justify-center rounded-full text-ink-primary lg:hidden',
            'transition-colors duration-base hover:bg-bg-muted',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus',
          )}
          aria-label={t('nav.openSidebar')}
        >
          <MenuIcon className="size-4" />
        </button>

        <div className="flex min-w-0 items-center justify-start gap-3">
          <h1 className="truncate text-[15px] font-bold leading-5 text-brand">
            {title}
          </h1>

          {!isHome && (
            <>
              <span
                className="hidden h-4 w-px shrink-0 bg-neutral-200 sm:block"
                aria-hidden="true"
              />

              <nav
                className="hidden items-center gap-1.5 text-tertiary-500 sm:flex"
                aria-label={t('nav.breadcrumb')}
              >
                {parentPath ? (
                  <>
                    <Link
                      to={parentPath}
                      className="text-[11px] leading-4 text-tertiary-500 transition-colors duration-base hover:text-brand"
                    >
                      {parentLabel}
                    </Link>
                    <span className="text-[11px] leading-4 text-tertiary-500">›</span>
                    <span className="text-[11px] leading-4 text-tertiary-500">
                      {title}
                    </span>
                  </>
                ) : (
                  <>
                    <Link
                      to={homePath}
                      className="text-[11px] leading-4 text-tertiary-500 transition-colors duration-base hover:text-brand"
                    >
                      {homeLabel}
                    </Link>
                    <span className="text-[11px] leading-4 text-tertiary-500">›</span>
                    <span className="text-[11px] leading-4 text-tertiary-500">
                      {title}
                    </span>
                  </>
                )}
              </nav>
            </>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <label className="relative hidden sm:block">
          <span className="sr-only">{t('nav.search')}</span>
          <SearchIcon className="pointer-events-none absolute start-2.5 top-1/2 size-3.5 -translate-y-1/2 text-tertiary-400" />
          <input
            type="search"
            placeholder={t('nav.searchPlaceholder')}
            className={cn(
              'h-4 w-[200px] rounded-lg border border-border bg-bg-subtle pe-2 ps-6',
              'text-[11px] leading-4 text-ink-primary placeholder:text-tertiary-400',
              'focus:border-border-focus focus:outline-none focus:ring-2 focus:ring-border-focus/20',
            )}
          />
        </label>

        <button
          type="button"
          className={cn(
            'relative inline-flex size-8 items-center justify-center rounded-full text-tertiary-500',
            'transition-colors duration-base hover:bg-bg-muted hover:text-brand',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus',
          )}
          aria-label={t('nav.notifications')}
        >
          <BellIcon className="h-3.5 w-3.5" />
          <span
            className="absolute end-1.5 top-1.5 size-2 rounded-full border border-bg-surface bg-[#EF4444]"
            aria-hidden="true"
          />
        </button>
      </div>
    </header>
  )
}
