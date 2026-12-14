import { cn } from '@/common/utils/cn.js'
import { getAccountTabs } from '../constants/identityLabels.js'
import { useT } from '@/common/i18n/useT.js'

export default function AccountTabs({ activeTab, onChange, className, tabKeys }) {
  useT()
  const tabs = getAccountTabs(tabKeys)

  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-0.5',
        className,
      )}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key

        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onChange(tab.key)}
            className={cn(
              'rounded-lg px-3 py-1.5 text-[13px] font-medium leading-5 transition-colors',
              isActive
                ? 'bg-white text-[#0A192F] shadow-[0px_1px_2px_rgba(0,0,0,0.05)]'
                : 'text-[#64748B] hover:text-[#0A192F]',
            )}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
