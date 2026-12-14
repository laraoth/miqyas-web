import { cn } from '@/common/utils/cn.js'

export default function OrganizationAvatar({ initials, avatar, className }) {
  return (
    <span
      className={cn(
        'flex size-5 shrink-0 items-center justify-center rounded-lg border text-sm font-bold leading-5',
        avatar.bg,
        avatar.border,
        avatar.text,
        className,
      )}
    >
      {initials}
    </span>
  )
}
