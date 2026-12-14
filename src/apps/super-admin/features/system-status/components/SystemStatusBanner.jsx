import { cn } from '@/common/utils/cn.js'
import { CheckCircleFilledIcon } from './icons.jsx'

export default function SystemStatusBanner({ status, className }) {
  const healthy = status?.healthy !== false

  return (
    <section
      dir="rtl"
      className={cn(
        'relative isolate flex items-center gap-2 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-2',
        'shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <span
        className={cn(
          'inline-flex shrink-0 items-center rounded-xl border px-2 py-1 text-[12px] font-bold leading-5',
          healthy
            ? 'border-[#D1FAE5] bg-[#ECFDF5] text-[#10B981]'
            : 'border-[#FECACA] bg-[#FEF2F2] text-[#DC2626]',
        )}
      >
        {status.badge}
      </span>

      <div className="min-w-0 flex-1">
        <h2 className="text-sm font-bold leading-6 text-[#0A192F]">{status.title}</h2>
        <p className="text-xs leading-5 text-[#64748B]">{status.description}</p>
      </div>

      <span
        className={cn(
          'pointer-events-none absolute -end-6 -top-6 size-24 rounded-full opacity-[0.03]',
          healthy ? 'bg-[#10B981]' : 'bg-[#DC2626]',
        )}
        aria-hidden="true"
      />

      <div
        className={cn(
          'flex size-6 shrink-0 items-center justify-center rounded-xl',
          healthy ? 'bg-[rgba(16,185,129,0.1)] text-[#10B981]' : 'bg-[#FEF2F2] text-[#DC2626]',
        )}
        aria-hidden="true"
      >
        <CheckCircleFilledIcon className="size-4" />
      </div>
    </section>
  )
}
