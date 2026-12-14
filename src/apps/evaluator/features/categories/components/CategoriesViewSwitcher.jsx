import { cn } from '@/common/utils/cn.js'
import { TableViewIcon, TreeViewIcon } from './icons.jsx'

const VIEWS = [
  { key: 'tree', label: 'عرض شجري', icon: TreeViewIcon },
  { key: 'table', label: 'عرض جدولي', icon: TableViewIcon },
]

export default function CategoriesViewSwitcher({ view, onChange, className }) {
  return (
    <div
      dir="rtl"
      className={cn(
        'inline-flex items-center gap-0.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-0.5',
        className,
      )}
      role="tablist"
      aria-label="طريقة عرض الفئات"
    >
      {VIEWS.map((item) => {
        const isActive = view === item.key
        const Icon = item.icon

        return (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.key)}
            className={cn(
              'inline-flex h-4 items-center gap-1 rounded-lg px-2.5',
              'text-[12px] font-semibold leading-4 transition-colors duration-base',
              isActive
                ? 'bg-white text-[#0A192F] shadow-[0px_1px_2px_rgba(0,0,0,0.05)]'
                : 'text-[#64748B] hover:text-[#334155]',
            )}
          >
            <Icon className="size-3 shrink-0" />
            <span>{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}
