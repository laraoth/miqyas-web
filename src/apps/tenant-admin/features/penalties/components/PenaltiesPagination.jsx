import { cn } from '@/common/utils/cn.js'
import { ChevronLeftIcon, ChevronRightIcon } from './icons.jsx'

export default function PenaltiesPagination({
  currentPage = 1,
  totalPages = 3,
  total = 6,
  pageSize = 6,
  itemLabel = 'عنصر',
  className,
}) {
  const visiblePages = [1, 2, 3]

  return (
    <div
      dir="rtl"
      className={cn(
        'flex flex-col gap-2 border-t border-[#E2E8F0] px-3 py-2 sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      <p className="text-[11px] font-medium leading-4 text-[#64748B]">
        عرض {pageSize} من أصل {total} {itemLabel}
      </p>

      <div className="flex items-center gap-1">
        <button
          type="button"
          className="inline-flex size-4 items-center justify-center rounded bg-[#F1F5F9] text-[#475569] transition-colors hover:bg-[#E2E8F0] disabled:opacity-40"
          disabled={currentPage <= 1}
          aria-label="الصفحة السابقة"
        >
          <ChevronRightIcon className="size-2" />
        </button>

        {visiblePages.map((page) => (
          <button
            key={page}
            type="button"
            className={cn(
              'inline-flex size-4 items-center justify-center rounded text-[13px] transition-colors',
              page === currentPage
                ? 'bg-[#14B8A6] text-white'
                : 'text-[#475569] hover:bg-[#F8FAFC]',
            )}
            aria-current={page === currentPage ? 'page' : undefined}
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          className="inline-flex size-4 items-center justify-center rounded bg-[#F1F5F9] text-[#475569] transition-colors hover:bg-[#E2E8F0] disabled:opacity-40"
          disabled={currentPage >= totalPages}
          aria-label="الصفحة التالية"
        >
          <ChevronLeftIcon className="size-2" />
        </button>
      </div>
    </div>
  )
}
