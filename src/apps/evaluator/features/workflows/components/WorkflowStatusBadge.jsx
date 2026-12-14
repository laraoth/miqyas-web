import { cn } from '@/common/utils/cn.js'
import { getWorkflowStatusLabel } from '../constants/workflowsData.js'

const STATUS_STYLES = {
  pending: 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]',
  approved: 'border-[#99F6E4] bg-[#F0FDFA] text-[#0D9488]',
  rejected: 'border-[#FECACA] bg-[#FEF2F2] text-[#DC2626]',
  completed: 'border-[#BBF7D0] bg-[#F0FDF4] text-[#16A34A]',
}

export default function WorkflowStatusBadge({ status, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold leading-4',
        STATUS_STYLES[status] ?? 'border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]',
        className,
      )}
    >
      {getWorkflowStatusLabel(status)}
    </span>
  )
}
