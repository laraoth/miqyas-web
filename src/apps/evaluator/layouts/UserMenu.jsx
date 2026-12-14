import { Link } from 'react-router-dom'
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

export function NavbarUserMenu({ className }) {
  const t = useT()
  const user = useAuthStore((state) => state.user)

  return (
    <Link
      to="/evaluator/account"
      className={cn('flex items-center gap-2 transition-opacity hover:opacity-80', className)}
    >
      <div className="hidden text-end sm:block">
        <p className="text-[10px] font-semibold leading-4 text-brand">
          {user?.name ?? user?.email ?? '—'}
        </p>
        <p className="text-[9px] leading-3.5 tracking-[-0.03em] text-tertiary-500">
          {getUserTypeLabel(user?.userType) || user?.roles?.[0] || t('userType.evaluator')}
        </p>
      </div>
      <UserAvatar
        name={user?.name}
        bordered
        className="size-7 shrink-0 border border-neutral-200 text-[9px]"
      />
    </Link>
  )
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
      <Link
        to="/evaluator/account"
        className="flex w-full items-center justify-start gap-1.5 rounded-lg px-1 py-1 transition-colors hover:bg-white/[0.04]"
      >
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
            {getUserTypeLabel(user?.userType) || user?.roles?.[0] || t('userType.evaluator')}
          </p>
        </div>
      </Link>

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
