import { cn } from '@/common/utils/cn.js'
import {
  getWorkflowStatusLabel,
  WORKFLOW_STATUS_OPTIONS,
} from '../constants/resultPublicationData.js'

const STATUS_STYLES = {
  approved: 'border-[#D1FAE5] bg-[#F0FDFA] text-[#047857]',
  pending: 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]',
  rejected: 'border-[#FECACA] bg-[#FEF2F2] text-[#DC2626]',
}

export default function WorkflowStatusBadge({ status, className }) {
  const styleKey = WORKFLOW_STATUS_OPTIONS[status]?.style ?? 'pending'

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold leading-4',
        STATUS_STYLES[styleKey],
        className,
      )}
    >
      {getWorkflowStatusLabel(status)}
    </span>
  )
}
