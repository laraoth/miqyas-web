import { cn } from '@/common/utils/cn.js'

const STATUS_STYLES = {
  published: {
    bg: 'bg-[#D1FAE5]',
    text: 'text-[#047857]',
    label: 'منشور',
  },
  draft: {
    bg: 'bg-[#F1F5F9]',
    text: 'text-[#64748B]',
    label: 'مسودة',
  },
  pending: {
    bg: 'bg-[#FEF3C7]',
    text: 'text-[#B45309]',
    label: 'بانتظار الموافقة',
  },
  archived: {
    bg: 'bg-[#F1F5F9]',
    text: 'text-[#64748B]',
    label: 'مؤرشف',
  },
}

export default function ExamStatusBadge({ status, className }) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES.draft

  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2 py-[7px] text-[10px] font-bold leading-[15px]',
        style.bg,
        style.text,
        className,
      )}
    >
      {style.label}
    </span>
  )
}
