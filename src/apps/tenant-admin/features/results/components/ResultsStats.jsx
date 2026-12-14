import { cn } from '@/common/utils/cn.js'
import { ResultsStatIcon } from './icons.jsx'

function ResultsStatCard({ label, value, iconBg, iconColor, icon, compactValue }) {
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
            'font-bold leading-7 tracking-wide text-[#0A192F]',
            compactValue ? 'text-[15px] leading-5' : 'text-xl',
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
        <ResultsStatIcon name={icon} className={iconColor} />
      </div>
    </article>
  )
}

export default function ResultsStats({ stats, className }) {
  return (
    <section dir="rtl" className={className} aria-label="إحصائيات النتائج">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <ResultsStatCard
            key={stat.key}
            {...stat}
            compactValue={stat.key === 'lastPublish'}
          />
        ))}
      </div>
    </section>
  )
}
