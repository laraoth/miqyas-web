import { cn } from '@/common/utils/cn.js'

function ActivityItem({ title, description, time, dotColor }) {
  return (
    <div className="flex items-start justify-end gap-2">
      <div className="min-w-0 flex-1 text-start">
        <p className="text-[11px] font-bold leading-4 text-[#0F172A]">{title}</p>
        <p className="text-[10px] leading-4 text-[#64748B]">{description}</p>
        <p className="pt-0.5 text-[10px] leading-[15px] text-[#94A3B8]">{time}</p>
      </div>

      <span
        className={cn(
          'mt-0.5 size-3 shrink-0 rounded-full border-4 border-white',
          dotColor,
        )}
        aria-hidden="true"
      />
    </div>
  )
}

export default function UserActivityLog({ activities, className }) {
  return (
    <section
      dir="rtl"
      className={cn(
        'flex flex-col rounded-2xl border border-[#E2E8F0] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <div className="border-b border-[#E2E8F0] px-3 py-2">
        <h2 className="text-start text-[13px] font-bold leading-5 text-[#0F172A]">
          سجل النشاط الأخير
        </h2>
      </div>

      <div className="relative flex flex-col gap-3 p-3">
        {activities.length === 0 ? (
          <p className="text-center text-sm text-[#64748B]">لا يوجد نشاط مسجّل حالياً.</p>
        ) : (
          <>
            <span
              className="absolute end-[18px] top-4 bottom-16 w-0.5 bg-[#F1F5F9]"
              aria-hidden="true"
            />

            {activities.map((activity) => (
              <ActivityItem key={activity.id} {...activity} />
            ))}

            <button
              type="button"
              className={cn(
                'mt-1 w-full rounded-lg bg-[rgba(30,64,175,0.05)] py-1.5',
                'text-[11px] font-bold leading-4 text-[#1E40AF]',
                'transition-colors hover:bg-[rgba(30,64,175,0.1)]',
              )}
            >
              عرض كل النشاطات
            </button>
          </>
        )}
      </div>
    </section>
  )
}
