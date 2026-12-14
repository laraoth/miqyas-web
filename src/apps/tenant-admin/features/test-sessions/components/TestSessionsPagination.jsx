import { cn } from '@/common/utils/cn.js'
import { ChevronLeftIcon, ChevronRightIcon } from './icons.jsx'

export default function TestSessionsPagination({
  currentPage = 1,
  totalPages = 1,
  total = 0,
  pageSize = 50,
  onPageChange,
  className,
}) {
  const pages = Array.from({ length: Math.max(totalPages, 1) }, (_, index) => index + 1)
  const visiblePages = pages.length <= 5 ? pages : pages.slice(0, 5)

  return (
    <div
      dir="rtl"
      className={cn(
        'flex flex-col gap-2 border-t border-[#E2E8F0] px-3 py-2 sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      <p className="text-[11px] font-medium leading-4 text-[#64748B]">
        عرض {Math.min(pageSize, total)} من أصل {total} جلسة
      </p>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange?.(currentPage - 1)}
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
            onClick={() => onPageChange?.(page)}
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
          onClick={() => onPageChange?.(currentPage + 1)}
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
