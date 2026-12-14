import { cn } from '@/common/utils/cn.js'
import { USER_ACTIVITIES } from '../constants/usersData.js'
import { ActivityDotIcon } from './icons.jsx'

function ActivityItem({ parts, time, iconBg, iconColor }) {
  return (
    <div className="flex items-start justify-end gap-2">
      <div className="min-w-0 flex-1 text-start">
        <p className="text-[11px] leading-[23px] text-[#0A192F]">
          {parts.map((part, index) => (
            <span
              key={`${part.text}-${index}`}
              className={cn(
                part.bold && 'font-bold',
                part.accent && 'font-semibold text-[#14B8A6]',
              )}
            >
              {part.text}
            </span>
          ))}
        </p>
        <p className="text-[10px] leading-4 text-[#94A3B8]">{time}</p>
      </div>

      <span
        className={cn(
          'flex size-4 shrink-0 items-center justify-center rounded-full border-4 border-white',
          iconBg,
        )}
        aria-hidden="true"
      >
        <ActivityDotIcon className={iconColor} />
      </span>
    </div>
  )
}

export default function RecentUserActivities({ className }) {
  return (
    <section
      dir="rtl"
      className={cn(
        'flex flex-col gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-3',
        'shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <button
          type="button"
          className="text-[11px] font-medium leading-4 text-[#14B8A6] transition-colors hover:text-[#0D9488]"
        >
          عرض الكل
        </button>
        <h2 className="text-sm font-bold leading-5 text-[#0A192F]">النشاطات الأخيرة</h2>
      </div>

      <div className="relative flex flex-col gap-3">
        <span
          className="absolute end-2 top-2 bottom-2 w-px bg-[#F1F5F9]"
          aria-hidden="true"
        />

        {USER_ACTIVITIES.map((activity) => (
          <ActivityItem key={activity.id} {...activity} />
        ))}
      </div>
    </section>
  )
}
