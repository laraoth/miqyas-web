import { cn } from '@/common/utils/cn.js'

const inputShellClassName =
  'flex h-4 w-[88px] shrink-0 items-center overflow-hidden rounded-lg border border-[#E2E8F0] bg-white focus-within:border-[#14B8A6] focus-within:ring-2 focus-within:ring-[#14B8A6]/20'

const inputClassName =
  'w-full bg-transparent px-1.5 text-center text-[13px] font-semibold leading-5 text-[#0A192F] focus:outline-none'

export default function SettingsNumberRow({
  label,
  description,
  value,
  onChange,
  id,
  min = 1,
  max = 999,
  suffix,
  disabled = false,
  className,
}) {
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-3 border-b border-[#F1F5F9] py-2 last:border-0',
        className,
      )}
    >
      <div className="min-w-0 flex-1 text-start">
        <label htmlFor={id} className="text-[13px] font-semibold leading-5 text-[#0A192F]">
          {label}
        </label>
        {description ? (
          <p className="mt-0.5 text-[11px] leading-4 text-[#64748B]">{description}</p>
        ) : null}
      </div>

      <div className="flex items-center gap-1">
        <div className={inputShellClassName}>
          <input
            id={id}
            type="number"
            min={min}
            max={max}
            value={value}
            disabled={disabled}
            onChange={(event) => {
              const next = Number(event.target.value)
              if (!Number.isNaN(next)) {
                onChange(next)
              }
            }}
            className={inputClassName}
          />
        </div>
        {suffix ? (
          <span className="text-[11px] font-medium leading-4 text-[#64748B]">{suffix}</span>
        ) : null}
      </div>
    </div>
  )
}
