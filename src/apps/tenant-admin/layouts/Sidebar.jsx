import { NavLink } from 'react-router-dom'
import { useUIStore } from '@/store/useUIStore.js'
import { cn } from '@/common/utils/cn.js'
import { useT } from '@/common/i18n/useT.js'
import BrandLogo from '@/common/brand/BrandLogo.jsx'
import { TENANT_ADMIN_NAV_ITEMS } from '../constants/navItems.js'
import SidebarUserMenu from './UserMenu.jsx'
import { NAV_ITEM_ICONS } from './icons.jsx'

const navLinkBaseClassName = cn(
  'relative isolate flex w-full min-h-[44px] items-center justify-start gap-2 rounded-xl px-3 py-2',
  'text-[13px] font-medium leading-5 transition-[color,background-color,box-shadow] duration-base',
)

export default function Sidebar({ className }) {
  const t = useT()
  const sidebarOpen = useUIStore((state) => state.sidebarOpen)
  const setSidebarOpen = useUIStore((state) => state.setSidebarOpen)

  const closeOnMobile = () => {
    if (window.matchMedia('(max-width: 1023px)').matches) {
      setSidebarOpen(false)
    }
  }

  return (
    <>
      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-primary-950/50 lg:hidden"
          aria-label={t('nav.closeSidebar')}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={cn(
          'fixed start-0 top-0 z-40 flex h-svh w-[288px] shrink-0 flex-col',
          'bg-[#0A192F] p-0 transition-transform duration-base lg:sticky lg:top-0 lg:self-stretch lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : 'max-lg:-translate-x-full max-lg:rtl:translate-x-full',
          className,
        )}
        aria-label={t('nav.main')}
      >
        <div className="flex w-full shrink-0 items-center justify-start border-b border-[#1E293B] px-4 py-4">
          <BrandLogo variant="dark" imgClassName="h-9 max-w-[188px]" />
        </div>

        <nav
          className={cn(
            'flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto overflow-x-hidden px-3 py-3',
            '[scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.2)_transparent]',
            '[&::-webkit-scrollbar]:w-1.5',
            '[&::-webkit-scrollbar-track]:bg-transparent',
            '[&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/20',
            '[&::-webkit-scrollbar-thumb:hover]:bg-white/30',
          )}
          aria-label={t('nav.main')}
        >
          {TENANT_ADMIN_NAV_ITEMS.map((item) => {
            const Icon = NAV_ITEM_ICONS[item.key]

            return (
              <NavLink
                key={item.key}
                to={item.path}
                end={item.end}
                onClick={closeOnMobile}
                className={({ isActive }) =>
                  cn(
                    navLinkBaseClassName,
                    isActive
                      ? cn(
                          'bg-[#14B8A6] text-white',
                          'shadow-[0_4px_8px_-2px_rgba(20,184,166,0.15)]',
                          '[&_svg]:text-white',
                        )
                      : 'text-[#94A3B8] hover:bg-white/[0.06] hover:text-[#E2E8F0] [&_svg]:text-[#64748B]',
                  )
                }
              >
                {Icon && <Icon className="size-4 shrink-0" />}
                <span className="min-w-0 text-start leading-5">{t(item.labelKey)}</span>
              </NavLink>
            )
          })}
        </nav>

        <SidebarUserMenu className="shrink-0" />
      </aside>
    </>
  )
}
