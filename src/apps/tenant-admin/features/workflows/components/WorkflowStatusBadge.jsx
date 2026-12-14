import { cn } from '@/common/utils/cn.js'

const STATUS_STYLES = {
  active: {
    bg: 'bg-[#D1FAE5]',
    text: 'text-[#047857]',
    label: 'نشط',
  },
  disabled: {
    bg: 'bg-[#F1F5F9]',
    text: 'text-[#64748B]',
    label: 'معطل',
  },
}

export default function WorkflowStatusBadge({ status, className }) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES.disabled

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
