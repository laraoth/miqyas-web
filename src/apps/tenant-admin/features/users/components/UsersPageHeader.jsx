import { cn } from '@/common/utils/cn.js'
import { UserPlusIcon } from './icons.jsx'

export default function UsersPageHeader({
  onCreateUser,
  className,
}) {
  return (
    <header
      dir="rtl"
      className={cn(
        'flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between',
        className,
      )}
    >
      <div className="flex flex-col items-start gap-1">
        <h1 className="text-lg font-bold leading-6 tracking-wide text-[#0A192F]">
          إدارة المستخدمين
        </h1>
        <p className="text-[13px] leading-5 text-[#64748B]">
          إدارة مستخدمي المؤسسة، الصلاحيات، ووصول الحسابات.
        </p>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={onCreateUser}
          className={cn(
            'inline-flex h-5 shrink-0 items-center gap-1.5 rounded-2xl bg-[#14B8A6] px-3',
            'text-[13px] font-semibold leading-5 text-white',
            'shadow-[0_10px_15px_-3px_rgba(20,184,166,0.2),0_4px_6px_-4px_rgba(20,184,166,0.2)]',
            'transition-colors duration-base hover:bg-[#0D9488]',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6]',
          )}
        >
          <span>إنشاء مستخدم جديد</span>
          <UserPlusIcon className="shrink-0 text-white" />
        </button>
      </div>
    </header>
  )
}
