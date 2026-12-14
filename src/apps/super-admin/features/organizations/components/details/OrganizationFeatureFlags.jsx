import { cn } from '@/common/utils/cn.js'
import { FEATURE_FLAG_LABELS } from '../../constants/organizationTypes.js'
import { InfoIcon } from '../icons.jsx'

function FlagItem({ label, enabled }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1.5">
      <span className="text-xs font-medium text-[#0F172A]">{label}</span>
      <span
        className={cn(
          'rounded-md px-1.5 py-0.5 text-[10px] font-semibold',
          enabled ? 'bg-[#ECFDF5] text-[#059669]' : 'bg-[#F1F5F9] text-[#64748B]',
        )}
      >
        {enabled ? 'مفعّل' : 'معطّل'}
      </span>
    </div>
  )
}

export default function OrganizationFeatureFlags({ featureFlags = {}, className }) {
  const entries = Object.entries(featureFlags)

  if (entries.length === 0) {
    return null
  }

  return (
    <section
      dir="rtl"
      className={cn(
        'overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white',
        'shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <header className="flex items-center justify-end gap-1 border-b border-[#E2E8F0] px-2 py-2">
        <h2 className="text-base font-bold leading-6 tracking-[-0.0410156em] text-[#0F172A]">
          ميزات المنصة
        </h2>
        <InfoIcon className="text-[#14B8A6]" />
      </header>

      <div className="grid grid-cols-1 gap-2 p-2 md:grid-cols-2">
        {entries.map(([key, enabled]) => (
          <FlagItem key={key} label={FEATURE_FLAG_LABELS[key] ?? key} enabled={Boolean(enabled)} />
        ))}
      </div>
    </section>
  )
}
