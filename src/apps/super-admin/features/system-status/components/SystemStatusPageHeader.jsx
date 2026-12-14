import { cn } from '@/common/utils/cn.js'
import { RefreshIcon } from './icons.jsx'

export default function SystemStatusPageHeader({ onRefresh, isRefreshing = false, className }) {
  return (
    <header
      dir="rtl"
      className={cn(
        'flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between',
        className,
      )}
    >
      <div className="flex max-w-xl flex-col items-start gap-0.5">
        <h1 className="text-base font-bold leading-6 text-[#0A192F]">مراقبة صحة المنصة</h1>
        <p className="text-xs leading-5 text-[#64748B]">
          مراقبة صحة المنصة وتوفر الخدمة والحالة التشغيلية لكافة الأنظمة الأساسية.
        </p>
      </div>

      <button
        type="button"
        onClick={onRefresh}
        disabled={isRefreshing}
        className={cn(
          'inline-flex h-4 shrink-0 items-center gap-1 rounded-xl border border-[#E2E8F0] bg-white px-2',
          'text-[11px] font-medium leading-4 text-[#0A192F]',
          'shadow-[0px_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:bg-[#F8FAFC]',
          'disabled:cursor-not-allowed disabled:opacity-60',
        )}
      >
        <span>{isRefreshing ? 'جاري التحديث...' : 'تحديث البيانات'}</span>
        <RefreshIcon className="text-[#64748B]" />
      </button>
    </header>
  )
}
