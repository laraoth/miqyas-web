import { cn } from '@/common/utils/cn.js'

export default function DashboardStatCard({
  label,
  value,
  icon: Icon,
  iconBg,
  iconColor,
  className,
}) {
  return (
    <article
      dir="rtl"
      className={cn(
        'flex items-start justify-between gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-3',
        className,
      )}
    >
      <div
        className={cn(
          'flex size-5 shrink-0 items-center justify-center rounded-xl',
          iconBg,
        )}
      >
        <Icon className={cn('shrink-0', iconColor)} />
      </div>

      <div className="flex min-w-0 flex-col items-start gap-0.5">
        <p className="text-[11px] font-medium leading-4 text-[#64748B]">{label}</p>
        <p className="text-xl font-bold leading-7 tracking-wide text-[#0A192F]">{value}</p>
      </div>
    </article>
  )
}
