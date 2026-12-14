import { cn } from '@/common/utils/cn.js'
import { StatIcon } from '../icons.jsx'

export default function OrganizationDetailsStatCard({ stat, className }) {
  return (
    <article
      className={cn(
        'flex flex-col gap-0.5 rounded-2xl border border-[#E2E8F0] bg-white p-2',
        'shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <span
          className={cn(
            'rounded px-1 py-0.5 text-xs font-bold leading-4',
            stat.badgeClass,
          )}
        >
          {stat.badge}
        </span>
        <div
          className={cn(
            'flex size-5 items-center justify-center rounded-lg',
            stat.iconBg,
          )}
        >
          <StatIcon name={stat.icon} className={cn('h-2.5 w-3', stat.iconColor)} />
        </div>
      </div>

      <p className="pt-1 text-xs leading-4 tracking-[-0.0361328em] text-[#64748B]">
        {stat.label}
      </p>
      <p className="text-[22px] font-bold leading-7 tracking-[0.00195312em] text-[#0F172A]">
        {stat.value}
      </p>
    </article>
  )
}
