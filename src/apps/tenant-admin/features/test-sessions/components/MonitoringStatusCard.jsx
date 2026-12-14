import { cn } from '@/common/utils/cn.js'
import { MONITORING_STATUS_STYLES } from '../constants/testSessionsData.js'
import { ShieldIcon } from './icons.jsx'

export default function MonitoringStatusCard({ status, className }) {
  const style = MONITORING_STATUS_STYLES[status] ?? MONITORING_STATUS_STYLES.normal

  return (
    <div
      dir="rtl"
      className={cn(
        'flex items-start gap-2 rounded-xl border p-2',
        style.bg,
        style.border,
        className,
      )}
    >
      <span
        className={cn(
          'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-lg bg-white/60',
          style.text,
        )}
      >
        <ShieldIcon className="size-3" />
      </span>
      <div className="min-w-0 flex-1 text-start">
        <div className="flex items-center gap-1">
          <span className={cn('size-1.5 shrink-0 rounded-full', style.dot)} aria-hidden="true" />
          <p className={cn('text-[13px] font-bold leading-5', style.text)}>
            حالة المراقبة: {style.label}
          </p>
        </div>
        <p className="mt-0.5 text-[11px] leading-4 text-[#64748B]">{style.description}</p>
      </div>
    </div>
  )
}
