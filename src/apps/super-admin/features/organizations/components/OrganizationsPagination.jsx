import { cn } from '@/common/utils/cn.js'
import { ChevronLeftIcon, ChevronRightIcon } from './icons.jsx'

export default function OrganizationsPagination({
  currentPage = 1,
  totalPages = 3,
  from = 1,
  to = 4,
  total = 124,
  className,
}) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <div
      dir="rtl"
      className={cn(
        'flex flex-col gap-2 border-t border-[#E2E8F0] bg-white px-3 py-2 sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      <p className="text-sm leading-5 text-[#64748B]">
        عرض{' '}
        <span className="font-medium text-[#0A192F]">{from}</span> إلى{' '}
        <span className="font-medium text-[#0A192F]">{to}</span> من أصل{' '}
        <span className="font-medium text-[#0A192F]">{total}</span> منظمة
      </p>

      <div className="flex items-center gap-1">
        <button
          type="button"
          className="inline-flex size-4 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#64748B] transition-colors hover:bg-[#F8FAFC] disabled:opacity-40"
          disabled={currentPage <= 1}
          aria-label="الصفحة السابقة"
        >
          <ChevronRightIcon />
        </button>

        {pages.map((page) => (
          <button
            key={page}
            type="button"
            className={cn(
              'inline-flex size-4 items-center justify-center rounded-lg text-sm font-medium leading-5 transition-colors',
              page === currentPage
                ? 'bg-[#14B8A6] text-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]'
                : 'border border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFC]',
            )}
            aria-current={page === currentPage ? 'page' : undefined}
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          className="inline-flex size-4 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#64748B] transition-colors hover:bg-[#F8FAFC] disabled:opacity-40"
          disabled={currentPage >= totalPages}
          aria-label="الصفحة التالية"
        >
          <ChevronLeftIcon />
        </button>
      </div>
    </div>
  )
}
