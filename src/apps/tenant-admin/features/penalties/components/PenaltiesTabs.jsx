import { cn } from '@/common/utils/cn.js'

const TABS = [
  { key: 'rules', label: 'قواعد العقوبات' },
  { key: 'applied', label: 'العقوبات المطبّقة' },
]

export default function PenaltiesTabs({ activeTab, onTabChange, className }) {
  return (
    <div
      dir="rtl"
      role="tablist"
      aria-label="أقسام إدارة العقوبات"
      className={cn(
        'inline-flex w-full gap-1 rounded-2xl border border-[#E2E8F0] bg-white p-1 sm:w-auto',
        className,
      )}
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab.key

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
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
