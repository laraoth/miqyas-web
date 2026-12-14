import { cn } from '@/common/utils/cn.js'

const STATUS_STYLES = {
  active: {
    bg: 'bg-[#D1FAE5]',
    text: 'text-[#047857]',
    label: 'نشط',
  },
  pending: {
    bg: 'bg-[#FEF3C7]',
    text: 'text-[#B45309]',
    label: 'معلق',
  },
  inactive: {
    bg: 'bg-[#FFE4E6]',
    text: 'text-[#BE123C]',
    label: 'غير نشط',
  },
}

export default function UserStatusBadge({ status, className }) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES.inactive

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
