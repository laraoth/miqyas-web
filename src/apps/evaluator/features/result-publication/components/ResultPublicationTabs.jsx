import { cn } from '@/common/utils/cn.js'
import { RESULT_PUBLICATION_TABS } from '../constants/resultPublicationData.js'

export default function ResultPublicationTabs({
  activeTab,
  onTabChange,
  readyCount,
  className,
}) {
  return (
    <div
      dir="rtl"
      role="tablist"
      aria-label="أقسام نشر النتائج"
      className={cn(
        'inline-flex w-full gap-1 rounded-2xl border border-[#E2E8F0] bg-white p-1 sm:w-auto',
        className,
      )}
    >
      {RESULT_PUBLICATION_TABS.map((tab) => {
        const isActive = activeTab === tab.key
        const count = tab.key === 'ready' ? readyCount : null

        return (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onTabChange(tab.key)}
            className={cn(
              'inline-flex h-4 flex-1 items-center justify-center gap-1 rounded-xl px-3 text-[13px] font-semibold leading-5 transition-colors sm:flex-none sm:min-w-[160px]',
              isActive
                ? 'bg-[#14B8A6] text-white shadow-[0px_4px_6px_-1px_rgba(20,184,166,0.2)]'
                : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#334155]',
            )}
          >
            <span>{tab.label}</span>
            {count !== null ? (
              <span
                className={cn(
                  'inline-flex min-w-3 items-center justify-center rounded-full px-1 text-[10px] font-bold leading-4',
                  isActive ? 'bg-white/20 text-white' : 'bg-[#F0FDFA] text-[#14B8A6]',
                )}
              >
                {count}
              </span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
