import { cn } from '@/common/utils/cn.js'
import { WorkflowStatIcon } from './icons.jsx'

function WorkflowStatCard({ label, value, iconBg, iconColor, icon }) {
  return (
    <article
      dir="rtl"
      className={cn(
        'flex items-center justify-between gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-3',
        'shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
      )}
    >
      <div className="flex min-w-0 flex-col items-start gap-0.5">
        <p className="whitespace-pre-line text-[11px] leading-4 text-[#64748B]">{label}</p>
        <p className="text-xl font-bold leading-7 tracking-wide text-[#0A192F]">{value}</p>
      </div>

      <div
        className={cn(
          'flex size-7 shrink-0 items-center justify-center rounded-2xl',
          iconBg,
        )}
      >
        <WorkflowStatIcon name={icon} className={iconColor} />
      </div>
    </article>
  )
}

export default function WorkflowsStats({ stats, className }) {
  return (
    <section dir="rtl" className={className} aria-label="إحصائيات سير العمل">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        {stats.map((stat) => (
          <WorkflowStatCard key={stat.key} {...stat} />
        ))}
      </div>
    </section>
  )
}
