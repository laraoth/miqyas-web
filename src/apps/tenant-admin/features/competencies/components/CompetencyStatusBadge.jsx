import { cn } from '@/common/utils/cn.js'
import { getStatusLabel } from '../constants/competenciesData.js'

const STATUS_STYLES = {
  active: { bg: 'bg-[#D1FAE5]', text: 'text-[#047857]' },
  inactive: { bg: 'bg-[#F1F5F9]', text: 'text-[#64748B]' },
}

export default function CompetencyStatusBadge({ status, className }) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES.inactive

  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2 py-[7px] text-[10px] font-bold leading-[15px]',
        style.bg,
        style.text,
        className,
      )}
    >
      {getStatusLabel(status)}
    </span>
  )
}
