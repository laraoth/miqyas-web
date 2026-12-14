import { cn } from '@/common/utils/cn.js'
import { getSanctionStatusLabel } from '../mappers/sanctionMapper.js'

const STATUS_STYLES = {
  applied: {
    bg: 'bg-[#FEF2F2]',
    text: 'text-[#BE123C]',
  },
  voided: {
    bg: 'bg-[#F1F5F9]',
    text: 'text-[#64748B]',
  },
}

export default function SanctionStatusBadge({ status, className }) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES.applied

  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2 py-[8.5px] text-[10px] font-medium leading-4',
        style.bg,
        style.text,
        className,
      )}
    >
      {getSanctionStatusLabel(status)}
    </span>
  )
}
