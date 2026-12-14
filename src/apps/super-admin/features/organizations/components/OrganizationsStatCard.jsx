import { cn } from '@/common/utils/cn.js'
import { StatIcon, TrendUpIcon } from './icons.jsx'

const BADGE_VARIANTS = {
  success: 'bg-[rgba(16,185,129,0.1)] text-[#10B981]',
  warning: 'bg-[rgba(245,158,11,0.1)] text-[#F59E0B]',
}

export default function OrganizationsStatCard({
  label,
  value,
  footer,
  icon,
  iconBg,
  blurColor,
  className,
}) {
  return (
    <article
      className={cn(
        'relative isolate flex flex-col justify-between overflow-hidden rounded-2xl border border-[rgba(226,232,240,0.5)] bg-white p-2',
        'shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.05),0px_2px_4px_-1px_rgba(0,0,0,0.03)]',
        className,
      )}
    >
      <span
        className={cn(
          'pointer-events-none absolute -start-[15px] -top-[15px] size-6 rounded-full blur-[20px]',
          blurColor,
        )}
        aria-hidden="true"
      />

      <div className="relative z-[1] flex items-start justify-between pb-1">
        <div className="flex flex-col items-start gap-0.5">
          <p className="text-xs font-medium leading-4 tracking-[0.00585938em] text-[#64748B]">
            {label}
          </p>
          <p className="text-[22px] font-bold leading-7 tracking-[0.015625em] text-[#0A192F]">
            {value}
          </p>
        </div>

        <div
          className={cn(
            'flex size-5 shrink-0 items-center justify-center rounded-lg text-[#0A192F]',
            iconBg,
          )}
        >
          <StatIcon
            name={icon}
            className={cn(
              icon === 'check' && 'text-[#10B981]',
              icon === 'clock' && 'text-[#F59E0B]',
              icon === 'ban' && 'text-[#EF4444]',
            )}
          />
        </div>
      </div>

      <div className="relative z-[2] flex items-center justify-start gap-1">
        {footer.type === 'badge' ? (
          <>
            <span
              className={cn(
                'inline-flex items-center gap-1 rounded-md px-1 py-0.5 text-xs font-medium leading-4',
                BADGE_VARIANTS[footer.variant],
              )}
            >
              {footer.text}
              {footer.variant === 'success' ? (
                <TrendUpIcon className="shrink-0 text-[#10B981]" />
              ) : null}
            </span>
            {footer.subtext ? (
              <span className="text-xs leading-4 tracking-[0.00195312em] text-[#64748B]">
                {footer.subtext}
              </span>
            ) : null}
          </>
        ) : (
          <p className="text-xs leading-4">
            {footer.parts.map((part, index) => (
              <span
                key={`${part.text}-${index}`}
                className={cn(
                  part.bold ? 'font-bold text-[#0A192F]' : 'text-[#64748B]',
                )}
              >
                {part.text}
              </span>
            ))}
          </p>
        )}
      </div>
    </article>
  )
}
