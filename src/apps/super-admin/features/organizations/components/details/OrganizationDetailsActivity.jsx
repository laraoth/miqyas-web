import { cn } from '@/common/utils/cn.js'

export default function OrganizationDetailsActivity({ activities, className }) {
  return (
    <section
      dir="rtl"
      className={cn(
        'flex flex-col rounded-2xl border border-[#E2E8F0] bg-white',
        'shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <header className="border-b border-[#E2E8F0] px-2 py-2">
        <h2 className="text-start text-sm font-bold leading-6 text-[#0F172A]">
          النشاطات الأخيرة
        </h2>
      </header>

      <div className="relative px-2 py-2">
        <span
          className="absolute end-4 top-4 bottom-4 w-0.5 bg-[#F1F5F9]"
          aria-hidden="true"
        />

        <ul className="flex flex-col gap-2">
          {activities.map((activity) => (
            <li key={activity.id} className="relative flex items-start gap-2">
              <div className="min-w-0 flex-1 pe-2">
                <p className="text-start text-sm font-bold leading-5 tracking-[-0.0273438em] text-[#0F172A]">
                  {activity.title}
                </p>
                <p className="text-start text-xs leading-4 tracking-[-0.0273438em] text-[#64748B]">
                  {activity.description}
                </p>
                <p className="text-start text-[10px] uppercase leading-[15px] tracking-[-0.0224609em] text-[#94A3B8]">
                  {activity.time}
                </p>
              </div>

              <span
                className={cn(
                  'relative z-10 flex size-3 shrink-0 items-center justify-center rounded-full border-4 border-white',
                  activity.color,
                  activity.ring,
                )}
                aria-hidden="true"
              />
            </li>
          ))}

          <li className="relative flex items-start gap-2">
            <button
              type="button"
              className="min-w-0 flex-1 pe-2 text-start text-[10.875px] font-bold leading-4 text-[#0D9488]"
            >
              عرض سجل النشاطات الكامل
            </button>
            <span
              className={cn(
                'relative z-10 flex size-3 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#94A3B8]',
                'shadow-[0px_0px_0px_1px_#F1F5F9]',
              )}
              aria-hidden="true"
            />
          </li>
        </ul>
      </div>
    </section>
  )
}
