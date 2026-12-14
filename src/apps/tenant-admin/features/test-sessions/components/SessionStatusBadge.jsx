import { cn } from '@/common/utils/cn.js'

const STATUS_STYLES = {
  active: {
    bg: 'bg-[#D1FAE5]',
    text: 'text-[#047857]',
    label: 'نشطة',
  },
  suspended: {
    bg: 'bg-[#FFFBEB]',
    text: 'text-[#B45309]',
    label: 'معلّقة',
  },
  completed: {
    bg: 'bg-[#EFF6FF]',
    text: 'text-[#1D4ED8]',
    label: 'مكتملة',
  },
  terminated: {
    bg: 'bg-[#FFE4E6]',
    text: 'text-[#BE123C]',
    label: 'منتهية',
  },
}

export default function SessionStatusBadge({ status, className }) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES.active

  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2 py-[8.5px] text-[10px] font-medium leading-4',
        style.bg,
        style.text,
        className,
      )}
    >
      {style.label}
    </span>
  )
}
