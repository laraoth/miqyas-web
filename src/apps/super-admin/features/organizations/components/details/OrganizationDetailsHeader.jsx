import { cn } from '@/common/utils/cn.js'
import { BanIcon, CheckCircleIcon, EditIcon } from '../icons.jsx'

export default function OrganizationDetailsHeader({
  organization,
  onEditClick,
  onSuspendClick,
  onReactivateClick,
  isSubmitting = false,
  className,
}) {
  const isSuspended = organization.status === 'suspended'

  return (
    <header
      dir="rtl"
      className={cn(
        'flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between',
        className,
      )}
    >
      <div className="flex max-w-xl flex-col items-start gap-1">
        <h1 className="text-xl font-bold leading-7 tracking-[-0.0234375em] text-[#0F172A]">
          {organization.pageTitle}
        </h1>
        <p className="text-sm leading-5 tracking-[-0.0263672em] text-[#64748B]">
          إدارة تفاصيل المنظمة والإعدادات والأنشطة الأخيرة الخاصة بها
        </p>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {isSuspended ? (
          <button
            type="button"
            onClick={onReactivateClick}
            disabled={isSubmitting}
            className={cn(
              'inline-flex h-8 items-center gap-1 rounded-xl bg-[#ECFDF5] px-2.5',
              'text-xs font-semibold leading-5 text-[#059669]',
              'transition-colors hover:bg-[#D1FAE5] disabled:opacity-60',
            )}
          >
            <span>إعادة التفعيل</span>
            <CheckCircleIcon className="size-3 text-[#059669]" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onSuspendClick}
            disabled={isSubmitting}
            className={cn(
              'inline-flex h-8 items-center gap-1 rounded-xl bg-[#FEF2F2] px-2.5',
              'text-xs font-semibold leading-5 text-[#DC2626]',
              'transition-colors hover:bg-[#FEE2E2] disabled:opacity-60',
            )}
          >
            <span>تعليق المنظمة</span>
            <BanIcon className="size-3 text-[#DC2626]" />
          </button>
        )}

        <button
          type="button"
          onClick={onEditClick}
          disabled={isSubmitting}
          className={cn(
            'inline-flex h-8 items-center gap-1 rounded-xl border border-[#E2E8F0] bg-white px-2.5',
            'text-sm font-semibold leading-5 tracking-[-0.0263672em] text-[#334155]',
            'transition-colors hover:bg-[#F8FAFC] disabled:opacity-60',
          )}
        >
          <span>تعديل المنظمة</span>
          <EditIcon className="size-3 text-[#334155]" />
        </button>
      </div>
    </header>
  )
}
