import { cn } from '@/common/utils/cn.js'
import {
  EXAM_FILTER_OPTIONS,
  SESSION_STATUS_OPTIONS,
} from '../constants/testSessionsData.js'
import { SearchIcon } from './icons.jsx'

export default function TestSessionsFilters({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  examFilter,
  onExamFilterChange,
  examOptions = EXAM_FILTER_OPTIONS,
  showStatusFilter = true,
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
          placeholder="البحث بالمستخدم أو الاختبار..."
          className={cn(
            'h-4 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-1 pe-6 ps-2',
            'text-[13px] leading-5 text-[#0A192F] placeholder:text-[#9CA3AF]',
            'focus:border-[#14B8A6] focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20',
          )}
          dir="rtl"
        />
        <SearchIcon className="pointer-events-none absolute start-2 top-1/2 size-3.5 -translate-y-1/2 text-[#94A3B8]" />
      </div>

      {showStatusFilter ? (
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
          {SESSION_STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : null}

      <select
        value={examFilter}
        onChange={(event) => onExamFilterChange(event.target.value)}
        className={cn(
          'h-4 min-w-[180px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-2',
          'text-[13px] leading-5 text-[#475569]',
          'focus:border-[#14B8A6] focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20',
        )}
        dir="rtl"
      >
        {examOptions.map((option) => (
          <option key={option.value ?? option.id} value={option.value ?? option.id}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
