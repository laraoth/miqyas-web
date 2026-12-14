import { cn } from '@/common/utils/cn.js'
import { ORGANIZATION_FILTERS } from '../constants/organizationsData.js'
import { SearchIcon, SlidersIcon } from './icons.jsx'

export default function OrganizationsTableToolbar({
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange,
  className,
}) {
  return (
    <div
      dir="rtl"
      className={cn(
        'flex flex-col gap-2 border-b border-[#E2E8F0] bg-white p-2.5 lg:flex-row lg:items-center lg:justify-between',
        className,
      )}
    >
      <div className="relative w-full lg:max-w-[320px]">
        <input
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="البحث عن منظمة، نطاق، أو بريد..."
          className={cn(
            'h-5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-[7px] pe-[40px] ps-2.5',
            'text-sm leading-[26px] text-[#0A192F] placeholder:text-[#9CA3AF]',
            'focus:border-[#14B8A6] focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20',
          )}
          dir="rtl"
        />
        <SearchIcon className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-0.5">
          {ORGANIZATION_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.key

            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => onFilterChange(filter.key)}
                className={cn(
                  'rounded-lg px-2 py-1.5 text-sm font-medium leading-5 transition-colors',
                  isActive
                    ? 'bg-white text-[#0A192F] shadow-[0px_1px_2px_rgba(0,0,0,0.05)]'
                    : 'text-[#64748B] hover:text-[#0A192F]',
                )}
              >
                {filter.label}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          className={cn(
            'inline-flex size-5 shrink-0 items-center justify-center rounded-xl',
            'border border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]',
            'shadow-[0px_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:text-[#0A192F]',
          )}
          aria-label="تصفية متقدمة"
        >
          <SlidersIcon />
        </button>
      </div>
    </div>
  )
}
