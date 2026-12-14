import { cn } from '@/common/utils/cn.js'
import { WorkflowsStatIcon } from './icons.jsx'

function WorkflowsStatCard({ label, value, iconBg, iconColor, icon, compactValue }) {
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
        <p
          className={cn(
            'font-bold tracking-wide text-[#0A192F]',
            compactValue ? 'text-[13px] leading-5' : 'text-xl leading-7',
          )}
        >
          {value}
        </p>
      </div>

      <div
        className={cn(
          'flex size-7 shrink-0 items-center justify-center rounded-2xl',
          iconBg,
        )}
      >
        <WorkflowsStatIcon name={icon} className={iconColor} />
      </div>
    </article>
  )
}

export default function WorkflowsStats({ stats, className }) {
  return (
    <section dir="rtl" className={className} aria-label="إحصائيات سير العمل">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <WorkflowsStatCard
            key={stat.key}
            {...stat}
            compactValue={stat.key === 'lastExecution'}
          />
        ))}
      </div>
    </section>
  )
}
