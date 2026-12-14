import { cn } from '@/common/utils/cn.js'

function TrendUpIcon({ className }) {
  return (
    <svg className={className} width="9" height="12" viewBox="0 0 9 12" fill="currentColor" aria-hidden="true">
      <path d="M4.5 0L8.4 6.75H0.6L4.5 0zM1 9.75h7v1.5H1v-1.5z" />
    </svg>
  )
}

function TrendDownIcon({ className }) {
  return (
    <svg className={className} width="9" height="12" viewBox="0 0 9 12" fill="currentColor" aria-hidden="true">
      <path d="M4.5 12L0.6 5.25h7.8L4.5 12zM1 0.75h7v1.5H1V0.75z" />
    </svg>
  )
}

function TrendFlatIcon({ className }) {
  return (
    <svg className={className} width="11" height="12" viewBox="0 0 11 12" fill="currentColor" aria-hidden="true">
      <path d="M1 5.25h9v1.5H1v-1.5z" />
    </svg>
  )
}

const trendStyles = {
  up: { text: 'text-[#16A34A]', Icon: TrendUpIcon },
  down: { text: 'text-[#DC2626]', Icon: TrendDownIcon },
  flat: { text: 'text-[#6B7280]', Icon: TrendFlatIcon },
}

export default function DashboardStatCard({
  label,
  value,
  trend,
  trendVariant = 'up',
  icon: Icon,
  iconBg,
  iconColor,
  className,
}) {
  const trendStyle = trendStyles[trendVariant]
  const TrendIcon = trendStyle.Icon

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
        {trend ? (
          <div className={cn('flex items-center gap-0.5 pt-0.5', trendStyle.text)}>
            <TrendIcon className="shrink-0" />
            <span className="text-[10px] leading-4">{trend}</span>
          </div>
        ) : null}
      </div>
    </article>
  )
}
