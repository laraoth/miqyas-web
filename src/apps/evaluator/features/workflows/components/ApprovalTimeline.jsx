import { cn } from '@/common/utils/cn.js'

const STEP_STYLES = {
  completed: {
    dot: 'bg-[#14B8A6] ring-4 ring-[#F0FDFA]',
    line: 'bg-[#14B8A6]',
    title: 'text-[#0A192F]',
  },
  current: {
    dot: 'bg-[#F59E0B] ring-4 ring-[#FFFBEB]',
    line: 'bg-[#E2E8F0]',
    title: 'text-[#B45309]',
  },
  upcoming: {
    dot: 'bg-[#E2E8F0] ring-4 ring-[#F8FAFC]',
    line: 'bg-[#E2E8F0]',
    title: 'text-[#94A3B8]',
  },
  rejected: {
    dot: 'bg-[#EF4444] ring-4 ring-[#FEF2F2]',
    line: 'bg-[#EF4444]',
    title: 'text-[#DC2626]',
  },
}

export default function ApprovalTimeline({ steps, className }) {
  return (
    <div dir="rtl" className={cn('flex flex-col', className)} aria-label="خط زمني للاعتماد">
      {steps.map((step, index) => {
        const styles = STEP_STYLES[step.status] ?? STEP_STYLES.upcoming
        const isLast = index === steps.length - 1

        return (
          <div key={step.key} className="flex gap-2">
            <div className="flex flex-col items-center">
              <span
                className={cn('mt-0.5 size-2.5 shrink-0 rounded-full', styles.dot)}
                aria-hidden="true"
              />
              {!isLast ? (
                <span className={cn('my-0.5 w-0.5 min-h-[28px] flex-1', styles.line)} aria-hidden="true" />
              ) : null}
            </div>

            <div className={cn('min-w-0 flex-1 pb-2', isLast && 'pb-0')}>
              <p className={cn('text-[12px] font-semibold leading-4', styles.title)}>{step.label}</p>
              {step.actor ? (
                <p className="text-[10px] leading-4 text-[#64748B]">{step.actor}</p>
              ) : null}
              {step.date ? (
                <p className="text-[10px] leading-4 text-[#94A3B8]">{step.date}</p>
              ) : null}
              {step.note ? (
                <p className="mt-0.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-1 text-[10px] leading-4 text-[#334155]">
                  {step.note}
                </p>
              ) : null}
            </div>
          </div>
        )
      })}
    </div>
  )
}
