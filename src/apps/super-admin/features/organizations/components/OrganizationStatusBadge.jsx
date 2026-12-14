import { cn } from '@/common/utils/cn.js'

const STATUS_STYLES = {
  active: {
    label: 'نشط',
    className:
      'border border-[rgba(16,185,129,0.2)] bg-[rgba(16,185,129,0.1)] text-[#10B981]',
    dot: 'bg-[#10B981]',
  },
  pending: {
    label: 'قيد الانتظار',
    className:
      'border border-[rgba(245,158,11,0.2)] bg-[rgba(245,158,11,0.1)] text-[#F59E0B]',
    dot: 'bg-[#F59E0B]',
  },
  suspended: {
    label: 'موقوف',
    className:
      'border border-[rgba(239,68,68,0.2)] bg-[rgba(239,68,68,0.1)] text-[#EF4444]',
    dot: 'bg-[#EF4444]',
  },
}

export default function OrganizationStatusBadge({ status, className }) {
  const style = STATUS_STYLES[status]

  if (!style) return null

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium leading-4',
        style.className,
        className,
      )}
    >
      <span>{style.label}</span>
      <span className={cn('size-[6px] shrink-0 rounded-full', style.dot)} aria-hidden="true" />
    </span>
  )
}
