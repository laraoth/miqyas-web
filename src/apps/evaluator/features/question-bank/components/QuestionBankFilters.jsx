import { cn } from '@/common/utils/cn.js'
import {
  CATEGORY_FILTER_OPTIONS,
  COMPETENCY_FILTER_OPTIONS,
  DIFFICULTY_OPTIONS,
  QUESTION_TYPE_OPTIONS,
} from '../constants/questionBankData.js'
import { SearchIcon } from './icons.jsx'

const selectClassName = cn(
  'h-4 min-w-[140px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-2',
  'text-[13px] leading-5 text-[#475569]',
  'focus:border-[#14B8A6] focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20',
)

export default function QuestionBankFilters({
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryFilterChange,
  competencyFilter,
  onCompetencyFilterChange,
  typeFilter,
  onTypeFilterChange,
  difficultyFilter,
  onDifficultyFilterChange,
  className,
}) {
  return (
    <div
      dir="rtl"
      className={cn(
        'flex flex-col gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-2',
        className,
      )}
    >
      <div className="relative min-w-0 flex-1">
        <input
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="البحث في نص السؤال..."
          className={cn(
            'h-4 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-1 pe-6 ps-2',
            'text-[13px] leading-5 text-[#0A192F] placeholder:text-[#9CA3AF]',
            'focus:border-[#14B8A6] focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20',
          )}
          dir="rtl"
        />
        <SearchIcon className="pointer-events-none absolute start-2 top-1/2 size-3.5 -translate-y-1/2 text-[#94A3B8]" />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <select
          value={categoryFilter}
          onChange={(event) => onCategoryFilterChange(event.target.value)}
          className={selectClassName}
          dir="rtl"
        >
          {CATEGORY_FILTER_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <select
          value={competencyFilter}
          onChange={(event) => onCompetencyFilterChange(event.target.value)}
          className={selectClassName}
          dir="rtl"
        >
          {COMPETENCY_FILTER_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <select
          value={typeFilter}
          onChange={(event) => onTypeFilterChange(event.target.value)}
          className={selectClassName}
          dir="rtl"
        >
          {QUESTION_TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <select
          value={difficultyFilter}
          onChange={(event) => onDifficultyFilterChange(event.target.value)}
          className={selectClassName}
          dir="rtl"
        >
          {DIFFICULTY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
