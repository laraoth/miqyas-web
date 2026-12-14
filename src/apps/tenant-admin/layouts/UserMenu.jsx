import { useAuthStore } from '@/store/useAuthStore.js'
import { useLogout } from '@/features/auth/hooks/useLogout.js'
import { cn } from '@/common/utils/cn.js'
import { useT } from '@/common/i18n/useT.js'
import { getUserTypeLabel } from '@/features/identity/constants/identityLabels.js'
import { LogoutIcon } from './icons.jsx'

function UserAvatar({ name, className, bordered = false, filled = true }) {
  const initial = name?.trim()?.charAt(0) ?? 'م'

  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full text-[11px] font-semibold',
        filled
          ? 'bg-primary-600 text-ink-inverse'
          : 'bg-transparent text-[#64748B]',
        bordered && 'border border-[#64748B]',
        className,
      )}
      aria-hidden="true"
    >
      {initial}
    </div>
  )
}

function formatRoleLine(user) {
  const roleLabel = getUserTypeLabel(user?.userType) || user?.roles?.[0] || getUserTypeLabel('tenant_admin')
  const organizationName = user?.organizationName ?? 'بنك الرياض'
  return `${roleLabel} · ${organizationName}`
}

export default function SidebarUserMenu({ className }) {
  const t = useT()
  const user = useAuthStore((state) => state.user)
  const logout = useLogout()

  return (
    <div
      className={cn(
        'flex w-full shrink-0 flex-col gap-0.5 border-t border-[#1E293B] px-3 py-2',
        className,
      )}
    >
      <div className="flex w-full items-center justify-start gap-1.5 px-1 py-1">
        <UserAvatar
          name={user?.name}
          bordered
          filled={false}
          className="size-6 shrink-0 text-[10px]"
        />
        <div className="min-w-0 flex-1 text-start">
          <p className="truncate text-[11px] font-medium leading-4 text-[#E2E8F0]">
            {user?.name ?? user?.email ?? '—'}
          </p>
          <p className="truncate text-[10px] leading-3.5 text-[#64748B]">
            {formatRoleLine(user)}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={logout}
        className={cn(
          'flex w-full items-center justify-start gap-1.5 rounded-lg px-1 py-1',
          'text-[11px] font-medium leading-4 text-[#EF4444]/80',
          'transition-colors duration-base hover:bg-white/[0.04] hover:text-[#EF4444]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20',
        )}
      >
        <LogoutIcon className="size-3 shrink-0 text-current" />
        <span>{t('auth.logout')}</span>
      </button>
    </div>
  )
}
