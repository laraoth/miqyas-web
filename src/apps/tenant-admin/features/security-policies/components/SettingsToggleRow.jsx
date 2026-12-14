import { cn } from '@/common/utils/cn.js'
import ToggleSwitch from './ToggleSwitch.jsx'

export default function SettingsToggleRow({
  label,
  description,
  checked,
  onChange,
  id,
  disabled,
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
        <p className="text-[13px] font-semibold leading-5 text-[#0A192F]">{label}</p>
        {description ? (
          <p className="mt-0.5 text-[11px] leading-4 text-[#64748B]">{description}</p>
        ) : null}
      </div>
      <ToggleSwitch id={id} checked={checked} onChange={onChange} disabled={disabled} />
    </div>
  )
}
