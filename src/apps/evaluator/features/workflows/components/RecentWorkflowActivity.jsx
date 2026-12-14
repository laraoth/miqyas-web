import { cn } from '@/common/utils/cn.js'

function ActivityDot({ borderColor, fillColor }) {
  return (
    <span
      className={cn(
        'flex size-4 shrink-0 items-center justify-center rounded-full border-2 bg-white',
        borderColor,
      )}
      aria-hidden="true"
    >
      <span className={cn('size-1.5 rounded-full', fillColor)} />
    </span>
  )
}

function ActivityItem({ title, description, borderColor, fillColor }) {
  return (
    <div className="flex items-start justify-end gap-2">
      <div className="min-w-0 flex-1 text-start">
        <p className="text-[11px] font-bold leading-4 text-[#0A192F]">{title}</p>
        <p className="text-[10px] leading-4 text-[#64748B]">{description}</p>
      </div>
      <ActivityDot borderColor={borderColor} fillColor={fillColor} />
    </div>
  )
}

export default function RecentWorkflowActivity({ activities, className }) {
  return (
    <section
      dir="rtl"
      className={cn(
        'flex flex-col gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
      aria-label="النشاط الأخير لسير العمل"
    >
      <h3 className="text-start text-[13px] font-bold leading-5 text-[#0A192F]">
        النشاط الأخير
      </h3>

      <div className="relative flex flex-col gap-3">
        <span
          className="absolute end-2 top-1 bottom-1 w-0.5 bg-[#E2E8F0]"
          aria-hidden="true"
        />

        {activities.map((activity) => (
          <ActivityItem key={activity.id} {...activity} />
        ))}
      </div>
    </section>
  )
}
