import { cn } from '@/common/utils/cn.js'
import { CheckIcon, ClockIcon, DocumentIcon, LayersIcon } from './icons.jsx'

const STAT_CONFIG = [
  {
    key: 'assignedAssessments',
    label: 'تقييمات معينة',
    icon: DocumentIcon,
    iconBg: 'bg-[#EFF6FF]',
    iconColor: 'text-[#2563EB]',
  },
  {
    key: 'completedAssessments',
    label: 'تقييمات مكتملة',
    icon: CheckIcon,
    iconBg: 'bg-[#F0FDF4]',
    iconColor: 'text-[#16A34A]',
  },
  {
    key: 'groupMemberships',
    label: 'عضويات المجموعات',
    icon: LayersIcon,
    iconBg: 'bg-[#FAF5FF]',
    iconColor: 'text-[#9333EA]',
  },
  {
    key: 'lastLogin',
    label: 'آخر تسجيل دخول',
    icon: ClockIcon,
    iconBg: 'bg-[#FFF7ED]',
    iconColor: 'text-[#EA580C]',
    isText: true,
  },
]

export default function UserDetailsStats({ stats, className }) {
  return (
    <section dir="rtl" className={className} aria-label="إحصائيات المستخدم">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
        {STAT_CONFIG.map((stat) => {
          const Icon = stat.icon
          const value = stats[stat.key]

          return (
            <article
              key={stat.key}
              className={cn(
                'flex items-center justify-between gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-3',
                'shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
              )}
            >
              <div className="flex min-w-0 flex-col items-start gap-0.5">
                <p className="text-[11px] font-medium leading-4 text-[#64748B]">{stat.label}</p>
                <p
                  className={cn(
                    'font-bold text-[#0F172A]',
                    stat.isText ? 'text-[13px] leading-5' : 'text-xl leading-7',
                  )}
                >
                  {value}
                </p>
              </div>

              <div
                className={cn(
                  'flex size-5 shrink-0 items-center justify-center rounded-2xl',
                  stat.iconBg,
                )}
              >
                <Icon className={stat.iconColor} />
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
