import { cn } from '@/common/utils/cn.js'
import { getExamStatusLabel } from '../constants/examConstants.js'

const STATUS_STYLES = {
  draft: { bg: 'bg-[#FFF7ED]', text: 'text-[#C2410C]' },
  published: { bg: 'bg-[#D1FAE5]', text: 'text-[#047857]' },
  archived: { bg: 'bg-[#F1F5F9]', text: 'text-[#64748B]' },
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
      {getExamStatusLabel(status)}
    </span>
  )
}
