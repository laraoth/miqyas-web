import { cn } from '@/common/utils/cn.js'
import { getDifficultyLabel } from '../constants/questionBankData.js'

const DIFFICULTY_STYLES = {
  easy: { bg: 'bg-[#D1FAE5]', text: 'text-[#047857]' },
  medium: { bg: 'bg-[#FEF3C7]', text: 'text-[#B45309]' },
  hard: { bg: 'bg-[#FEE2E2]', text: 'text-[#DC2626]' },
}

export default function DifficultyBadge({ difficulty, className }) {
  const style = DIFFICULTY_STYLES[difficulty] ?? DIFFICULTY_STYLES.medium

  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2 py-[7px] text-[10px] font-bold leading-[15px]',
        style.bg,
        style.text,
        className,
      )}
    >
      {getDifficultyLabel(difficulty)}
    </span>
  )
}
