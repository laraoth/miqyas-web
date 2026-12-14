import { cn } from '@/common/utils/cn.js'

export default function ToggleSwitch({ checked, onChange, id, disabled, className }) {
  return (
    <button
      type="button"
      id={id}
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-[22px] w-[40px] shrink-0 rounded-full transition-colors duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6]/30',
        checked ? 'bg-[#14B8A6]' : 'bg-[#CBD5E1]',
        disabled && 'cursor-not-allowed opacity-50',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute top-[2px] size-[18px] rounded-full bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.15)] transition-all duration-200',
          checked ? 'start-[20px]' : 'start-[2px]',
        )}
      />
    </button>
  )
}
