import { cn } from '@/common/utils/cn.js'

export default function TestSessionsPageHeader({
  className,
  onRefresh,
  isRefreshing,
  title = 'جلسات الاختبار',
  description = 'مراقبة وإدارة جلسات الاختبار وتتبع أحداث المراقبة.',
}) {
  return (
    <header
      dir="rtl"
      className={cn('flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between', className)}
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-lg font-bold leading-6 tracking-wide text-[#0A192F]">
          {title}
        </h1>
        <p className="text-[13px] leading-5 text-[#64748B]">{description}</p>
      </div>
      {onRefresh ? (
        <button
          type="button"
          onClick={onRefresh}
          disabled={isRefreshing}
          className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#334155] hover:bg-[#F8FAFC] disabled:opacity-60"
        >
          تحديث
        </button>
      ) : null}
    </header>
  )
}
