import { cn } from '@/common/utils/cn.js'

export default function RoleTypeBadge({ isSystemRole, className }) {
  const style = isSystemRole
    ? {
        bg: 'bg-[#F1F5F9]',
        text: 'text-[#475569]',
        label: 'نظامي',
      }
    : {
        bg: 'bg-[#D1FAE5]',
        text: 'text-[#047857]',
        label: 'مخصص',
      }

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
