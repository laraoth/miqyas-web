import { cn } from '@/common/utils/cn.js'
import {
  getPublicationStatusLabel,
  PUBLICATION_STATUS_OPTIONS,
} from '../constants/resultPublicationData.js'

const STATUS_STYLES = {
  ready: 'border-[#99F6E4] bg-[#F0FDFA] text-[#0D9488]',
  published: 'border-[#BBF7D0] bg-[#F0FDF4] text-[#16A34A]',
  awaiting: 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]',
  grading: 'border-[#FECACA] bg-[#FEF2F2] text-[#DC2626]',
}

export default function PublicationStatusBadge({ status, className }) {
  const styleKey = PUBLICATION_STATUS_OPTIONS[status]?.style ?? 'awaiting'

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold leading-4',
        STATUS_STYLES[styleKey],
        className,
      )}
    >
      {getPublicationStatusLabel(status)}
    </span>
  )
}
