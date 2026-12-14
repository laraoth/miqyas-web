import { cn } from '@/common/utils/cn.js'
import { EditIcon, KeyIcon } from './icons.jsx'

export default function UserDetailsPageHeader({
  user,
  className,
  onEdit,
  onResetPassword,
  disabled = false,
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
        <h1 className="text-lg font-bold leading-6 tracking-tight text-[#0F172A]">
          {user.name}
        </h1>
        <p className="text-[13px] leading-5 text-[#64748B]">
          ملف المستخدم، الصلاحيات، ونشاط الحساب الخاص بالعضو.
        </p>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={onEdit}
          disabled={disabled}
          className={cn(
            'inline-flex h-4 items-center gap-1 rounded-2xl bg-[#1E40AF] px-2.5',
            'text-[13px] font-semibold leading-5 text-white',
            'shadow-[0_10px_15px_-3px_rgba(30,64,175,0.2),0_4px_6px_-4px_rgba(30,64,175,0.2)]',
            'transition-colors hover:bg-[#1D4ED8]',
            disabled && 'cursor-not-allowed opacity-60',
          )}
        >
          <span>تعديل المستخدم</span>
          <EditIcon className="shrink-0 text-white" />
        </button>

        <button
          type="button"
          onClick={onResetPassword}
          disabled={disabled}
          className={cn(
            'inline-flex h-4 items-center gap-1 rounded-2xl border border-[#E2E8F0] bg-[#F1F5F9] px-2.5',
            'text-[13px] font-semibold leading-5 text-[#334155]',
            'transition-colors hover:bg-[#E2E8F0]',
            disabled && 'cursor-not-allowed opacity-60',
          )}
        >
          <span>إعادة تعيين كلمة المرور</span>
          <KeyIcon className="shrink-0 text-[#334155]" />
        </button>
      </div>
    </header>
  )
}
