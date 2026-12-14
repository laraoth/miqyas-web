import { cn } from '@/common/utils/cn.js'
import {
  USER_STATUS_FILTER_OPTIONS,
  USER_TYPE_FILTER_OPTIONS,
} from '../constants/userTypes.js'
import { SearchIcon } from './icons.jsx'

export default function UsersFilters({
  searchQuery,
  onSearchChange,
  userTypeFilter,
  onUserTypeFilterChange,
  statusFilter,
  onStatusFilterChange,
  className,
}) {
  return (
    <div
      dir="rtl"
      className={cn(
        'flex flex-col gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-2 lg:flex-row lg:items-center',
        className,
      )}
    >
      <div className="relative min-w-0 flex-1">
        <input
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="البحث بالاسم أو البريد الإلكتروني..."
          className={cn(
            'h-4 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-1 pe-6 ps-2',
            'text-[13px] leading-5 text-[#0A192F] placeholder:text-[#9CA3AF]',
            'focus:border-[#14B8A6] focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20',
          )}
          dir="rtl"
        />
        <SearchIcon className="pointer-events-none absolute start-2 top-1/2 size-3.5 -translate-y-1/2 text-[#94A3B8]" />
      </div>

      <select
        value={userTypeFilter}
        onChange={(event) => onUserTypeFilterChange(event.target.value)}
        className={cn(
          'h-4 min-w-[150px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-2',
          'text-[13px] leading-5 text-[#475569]',
          'focus:border-[#14B8A6] focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20',
        )}
        dir="rtl"
      >
        {USER_TYPE_FILTER_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <select
        value={statusFilter}
        onChange={(event) => onStatusFilterChange(event.target.value)}
        className={cn(
          'h-4 min-w-[150px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-2',
          'text-[13px] leading-5 text-[#475569]',
          'focus:border-[#14B8A6] focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20',
        )}
        dir="rtl"
      >
        {USER_STATUS_FILTER_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
