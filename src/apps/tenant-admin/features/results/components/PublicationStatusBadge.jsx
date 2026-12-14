import { cn } from '@/common/utils/cn.js'
import { getPublicationStatusLabel } from '../constants/resultsData.js'

const STATUS_STYLES = {
  published: {
    bg: 'bg-[#D1FAE5]',
    text: 'text-[#047857]',
  },
  unpublished: {
    bg: 'bg-[#FEF3C7]',
    text: 'text-[#B45309]',
  },
  ready_to_publish: {
    bg: 'bg-[#CCFBF1]',
    text: 'text-[#0F766E]',
  },
  pending_grading: {
    bg: 'bg-[#FEE2E2]',
    text: 'text-[#B91C1C]',
  },
  pending_calculation: {
    bg: 'bg-[#FEF3C7]',
    text: 'text-[#B45309]',
  },
}

export default function PublicationStatusBadge({ status, className }) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES.unpublished

  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2 py-[8.5px] text-[10px] font-medium leading-4',
        style.bg,
        style.text,
        className,
      )}
    >
      {getPublicationStatusLabel(status)}
    </span>
  )
}
