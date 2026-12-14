import { cn } from '@/common/utils/cn.js'
import { getQuestionTypeLabel } from '../constants/questionConstants.js'

const TYPE_STYLES = {
  mcq: { bg: 'bg-[#EFF6FF]', text: 'text-[#2563EB]' },
  short_answer: { bg: 'bg-[#F0FDFA]', text: 'text-[#0D9488]' },
}

export default function QuestionTypeBadge({ type, className }) {
  const style = TYPE_STYLES[type] ?? TYPE_STYLES.mcq

  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2 py-[7px] text-[10px] font-bold leading-[15px]',
        style.bg,
        style.text,
        className,
      )}
    >
      {getQuestionTypeLabel(type)}
    </span>
  )
}
