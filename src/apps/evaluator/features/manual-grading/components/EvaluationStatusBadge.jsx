import { cn } from '@/common/utils/cn.js'
import { getStatusLabel } from '../constants/manualGradingData.js'

const STATUS_STYLES = {
  pending: 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]',
  in_review: 'border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]',
}

export default function EvaluationStatusBadge({ status, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold leading-4',
        STATUS_STYLES[status] ?? 'border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]',
        className,
      )}
    >
      {getStatusLabel(status)}
    </span>
  )
}
