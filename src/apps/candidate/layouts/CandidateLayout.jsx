import { NavLink, Outlet } from 'react-router-dom'
import { cn } from '@/common/utils/cn.js'
import { useT } from '@/common/i18n/useT.js'
import BrandLogo from '@/common/brand/BrandLogo.jsx'
import { useAuthStore } from '@/store/useAuthStore.js'
import {
  ChartIcon,
  GearIcon,
  GridIcon,
  RefreshIcon,
} from '../components/icons.jsx'
import {
  getCandidateDisplayName,
  getCandidateInitials,
  getCandidateRoleLabel,
} from '../utils/candidateUser.js'

const NAV_ITEMS = [
  { to: '/candidate', end: true, labelKey: 'nav.candidateDashboard', icon: GridIcon },
  { to: '/candidate/analytics', labelKey: 'nav.candidateAnalytics', icon: ChartIcon },
  { to: '/candidate/settings', labelKey: 'nav.candidateSettings', icon: GearIcon },
]

export default function CandidateLayout() {
  const t = useT()
  const user = useAuthStore((state) => state.user)
  const displayName = getCandidateDisplayName(user)
  const initials = getCandidateInitials(user)
  const roleLabel = getCandidateRoleLabel(user)

  return (
    <div
      data-app="candidate"
      className="min-h-svh bg-[#F5F7FA] text-[#0F172A]"
    >
      <header className="sticky top-0 z-40 border-b border-[#E8EDF2] bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-13 max-w-6xl items-center justify-between gap-3 px-4 sm:h-14 sm:px-6 lg:px-8" style={{ height: 52 }}>
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex min-w-0 items-center gap-2">
              <BrandLogo variant="light" imgClassName="h-7 max-w-[148px]" />
            </div>

            <nav className="hidden items-center gap-0.5 md:flex">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12px] font-semibold transition',
                      isActive
                        ? 'bg-[#F0FDFA] text-[#0F766E]'
                        : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]',
                    )
                  }
                >
                  <item.icon className="size-3.5" />
                  {t(item.labelKey)}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              className="inline-flex size-8 items-center justify-center rounded-lg border border-[#E8EDF2] bg-white text-[#94A3B8] transition hover:text-[#0F172A]"
              aria-label={t('nav.refresh')}
            >
              <RefreshIcon className="size-3.5" />
            </button>
            <div className="flex items-center gap-1.5 rounded-lg border border-[#E8EDF2] bg-[#F8FAFC] py-0.5 pe-0.5 ps-2">
              <div className="hidden text-end sm:block">
                <p className="text-[11px] font-semibold leading-3.5">{displayName}</p>
                <p className="text-[9px] text-[#94A3B8]">{roleLabel}</p>
              </div>
              <span className="inline-flex size-7 items-center justify-center rounded-md bg-[#14B8A6] text-[10px] font-bold text-white">
                {initials}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
        <Outlet />
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E8EDF2] bg-white/95 backdrop-blur md:hidden">
        <div className="flex items-stretch justify-around px-1 py-1.5">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'flex min-w-[76px] flex-col items-center gap-0.5 rounded-lg px-2 py-1.5 text-[10px] font-semibold transition',
                  isActive ? 'text-[#0F172A]' : 'text-[#94A3B8]',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon className={cn('size-4', isActive ? 'text-[#0F172A]' : 'text-[#94A3B8]')} />
                  <span>{t(item.labelKey)}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      <div className="h-16 md:hidden" />
    </div>
  )
}
