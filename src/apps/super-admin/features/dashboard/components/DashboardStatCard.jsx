import { cn } from '@/common/utils/cn.js'

function TrendUpIcon({ className }) {
  return (
    <svg
      className={className}
      width="9"
      height="12"
      viewBox="0 0 9 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4.5 0L8.39711 6.75H0.602886L4.5 0Z"
        fill="currentColor"
      />
      <path d="M1 9.75H8V11.25H1V9.75Z" fill="currentColor" />
    </svg>
  )
}

function TrendDownIcon({ className }) {
  return (
    <svg
      className={className}
      width="9"
      height="12"
      viewBox="0 0 9 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4.5 12L0.602886 5.25H8.39711L4.5 12Z"
        fill="currentColor"
      />
      <path d="M1 0.75H8V2.25H1V0.75Z" fill="currentColor" />
    </svg>
  )
}

const badgeVariants = {
  up: {
    bg: 'bg-[#ECFDF5]',
    text: 'text-[#10B981]',
    Icon: TrendUpIcon,
  },
  down: {
    bg: 'bg-[#FFF1F2]',
    text: 'text-[#F43F5E]',
    Icon: TrendDownIcon,
  },
  text: {
    bg: 'bg-[#ECFDF5]',
    text: 'text-[#10B981]',
    Icon: null,
  },
}

export default function DashboardStatCard({
  label,
  value,
  badge,
  icon: Icon,
  iconBg,
  iconColor,
  className,
}) {
  const badgeStyle = badgeVariants[badge.variant]

  return (
    <article
      dir="rtl"
      className={cn(
        'flex flex-col items-stretch gap-1.5 rounded-2xl border border-[#F1F5F9] bg-white p-2',
        'shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <div
          className={cn(
            'flex size-5 shrink-0 items-center justify-center rounded-lg',
            iconBg,
          )}
        >
          <Icon className={cn('shrink-0', iconColor)} />
        </div>

        <div
          className={cn(
            'flex shrink-0 items-center gap-0.5 rounded-md px-1 py-0.5',
            badgeStyle.bg,
          )}
        >
          <span
            className={cn(
              'text-xs font-bold leading-4',
              badgeStyle.text,
            )}
          >
            {badge.text}
          </span>
          {badgeStyle.Icon ? (
            <badgeStyle.Icon className={cn('shrink-0', badgeStyle.text)} />
          ) : null}
        </div>
      </div>

      <div className="flex flex-col items-start pt-0.5">
        <p className="text-xs font-medium leading-4 text-[#64748B]">
          {label}
        </p>
        <p className="text-xl font-bold leading-7 tracking-[0.00683594em] text-[#0A192F]">
          {value}
        </p>
      </div>
    </article>
  )
}
