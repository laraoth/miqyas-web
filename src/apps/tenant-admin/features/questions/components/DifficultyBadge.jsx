import { cn } from '@/common/utils/cn.js'
import { getDifficultyLevelLabel } from '../constants/questionConstants.js'

const DIFFICULTY_STYLES = {
  1: { bg: 'bg-[#D1FAE5]', text: 'text-[#047857]' },
  2: { bg: 'bg-[#D1FAE5]', text: 'text-[#047857]' },
  3: { bg: 'bg-[#FEF3C7]', text: 'text-[#B45309]' },
  4: { bg: 'bg-[#FEE2E2]', text: 'text-[#DC2626]' },
  5: { bg: 'bg-[#FEE2E2]', text: 'text-[#DC2626]' },
}

export default function DifficultyBadge({ level, className }) {
  const style = DIFFICULTY_STYLES[level] ?? DIFFICULTY_STYLES[3]

  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2 py-[7px] text-[10px] font-bold leading-[15px]',
        style.bg,
        style.text,
        className,
      )}
    >
      {getDifficultyLevelLabel(level)}
    </span>
  )
}
