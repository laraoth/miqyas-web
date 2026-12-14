import { cn } from '@/common/utils/cn.js'

const AVATAR_COLORS = [
  'bg-[#DBEAFE] text-[#2563EB]',
  'bg-[#CCFBF1] text-[#0D9488]',
  'bg-[#F3E8FF] text-[#9333EA]',
  'bg-[#FFEDD5] text-[#EA580C]',
]

export default function UserAvatar({ name, index = 0, className }) {
  const initial = name.trim().charAt(0)

  return (
    <span
      className={cn(
        'flex size-4 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] text-[13px] font-semibold',
        AVATAR_COLORS[index % AVATAR_COLORS.length],
        className,
      )}
      aria-hidden="true"
    >
      {initial}
    </span>
  )
}
