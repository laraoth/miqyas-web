import { cn } from '@/common/utils/cn.js'

/** Shared spacing / type scale for the candidate web UI */
export const stackClassName = 'flex flex-col gap-3 sm:gap-4'
export const gridGapClassName = 'gap-3 sm:gap-4'

export function PageHeader({ title, description, actions, className }) {
  return (
    <div
      className={cn(
        'mb-4 flex flex-col gap-3 border-b border-[#E8EDF2] pb-3.5 sm:mb-5 sm:flex-row sm:items-end sm:justify-between',
        className,
      )}
    >
      <div className="min-w-0">
        <h1 className="text-[20px] font-bold leading-7 tracking-tight text-[#0F172A] sm:text-[22px]">
          {title}
        </h1>
        {description ? (
          <p className="mt-1 max-w-2xl text-[12.5px] leading-5 text-[#64748B]">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  )
}

export function SectionLabel({ icon: Icon, children, className }) {
  return (
    <div
      className={cn(
        'mb-2 flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-[#475569]',
        className,
      )}
    >
      {Icon ? <Icon className="size-3.5 text-[#14B8A6]" /> : null}
      <span>{children}</span>
    </div>
  )
}

export function SoftCard({ children, className }) {
  return (
    <div
      className={cn(
        'rounded-xl border border-[#E8EDF2] bg-white p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:p-4',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function StatusPill({ children, tone = 'teal', className }) {
  const tones = {
    teal: 'bg-[#14B8A6]/90 text-white',
    dark: 'bg-[#0F172A] text-white',
    muted: 'bg-[#F1F5F9] text-[#64748B]',
    outline: 'border border-white/25 bg-white/5 text-[#E2E8F0]',
    danger: 'bg-[#FEF2F2] text-[#DC2626]',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

export function EnabledValue({ enabled, value }) {
  if (value != null) {
    return <span className="text-[12px] font-semibold text-[#0F172A]">{value}</span>
  }

  return (
    <span className={cn('text-[12px] font-semibold', enabled ? 'text-[#0F172A]' : 'text-[#94A3B8]')}>
      {enabled ? 'مفعّل' : 'معطّل'}
    </span>
  )
}

export function RuleRow({ icon: Icon, label, enabled, value, iconTone = 'teal' }) {
  return (
    <div className="flex items-center gap-2.5 py-1.5">
      <span
        className={cn(
          'inline-flex size-6.5 shrink-0 items-center justify-center rounded-lg text-white',
          iconTone === 'red' ? 'bg-[#F87171]' : 'bg-[#2DD4BF]',
        )}
        style={{ width: 26, height: 26 }}
      >
        {Icon ? <Icon className="size-3.5" /> : null}
      </span>
      <p className="min-w-0 flex-1 text-[12.5px] font-medium text-[#334155]">{label}</p>
      <EnabledValue enabled={enabled} value={value} />
    </div>
  )
}

export function PrimaryButton({ children, className, tone = 'teal', ...props }) {
  const tones = {
    teal: 'bg-[#14B8A6] text-white hover:bg-[#0D9488]',
    black: 'bg-[#0F172A] text-white hover:bg-[#1E293B]',
    white: 'bg-white text-[#0F172A] hover:bg-[#F8FAFC]',
  }

  return (
    <button
      type="button"
      className={cn(
        'inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg px-3.5 text-[12.5px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-[140px]',
        tones[tone],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export function ProgressBar({ value, className, barClassName }) {
  return (
    <div className={cn('h-1.5 overflow-hidden rounded-full bg-[#E8EDF2]', className)}>
      <div
        className={cn('h-full rounded-full bg-[#14B8A6] transition-all', barClassName)}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  )
}

export function StickyActionBar({ children, className }) {
  return (
    <div
      className={cn(
        'sticky bottom-0 z-20 -mx-4 mt-5 border-t border-[#E8EDF2] bg-[#F5F7FA]/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8',
        className,
      )}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        {children}
      </div>
    </div>
  )
}

export function CardTitle({ children, className }) {
  return <h2 className={cn('text-[13px] font-bold text-[#0F172A]', className)}>{children}</h2>
}

export function MutedText({ children, className }) {
  return <p className={cn('text-[12px] leading-5 text-[#64748B]', className)}>{children}</p>
}
