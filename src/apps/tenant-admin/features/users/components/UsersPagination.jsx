import { cn } from '@/common/utils/cn.js'

export default function UsersPagination({ total = 0, filteredTotal = 0, className }) {
  return (
    <div
      dir="rtl"
      className={cn(
        'flex flex-col gap-2 border-t border-[#E2E8F0] px-3 py-2 sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      <p className="text-[11px] font-medium leading-4 text-[#64748B]">
        {filteredTotal === total
          ? `عرض ${total} مستخدم`
          : `عرض ${filteredTotal} من أصل ${total} مستخدم`}
      </p>
    </div>
  )
}
