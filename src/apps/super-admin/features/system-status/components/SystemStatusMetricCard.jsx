import { cn } from '@/common/utils/cn.js'
import { MetricIcon } from './icons.jsx'

export default function SystemStatusMetricCard({ metric, className }) {
  return (
    <article
      className={cn(
        'flex items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-2',
        'shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <div className="min-w-0 flex-1">
        <p className="text-start text-[11px] font-medium leading-5 text-[#64748B]">{metric.label}</p>
        <p className="text-start text-xl font-bold leading-7 tracking-[-0.0195312em] text-[#0A192F]">
          {metric.value}
        </p>
      </div>

      <div
        className={cn(
          'flex size-5 shrink-0 items-center justify-center rounded-full',
          metric.iconBg,
          metric.iconColor,
        )}
      >
        <MetricIcon name={metric.icon} />
      </div>
    </article>
  )
}
