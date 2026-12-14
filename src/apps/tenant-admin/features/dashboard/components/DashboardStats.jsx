import { cn } from '@/common/utils/cn.js'
import DashboardStatCard from './DashboardStatCard.jsx'
import { DashboardStatIcon } from './DashboardStatsIcons.jsx'

function DashboardStatSkeleton() {
  return (
    <article
      dir="rtl"
      className="flex items-start justify-between gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-3"
    >
      <div className="size-5 shrink-0 animate-pulse rounded-xl bg-[#E2E8F0]" />
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
        <div className="h-3 w-24 animate-pulse rounded bg-[#E2E8F0]" />
        <div className="h-6 w-16 animate-pulse rounded bg-[#E2E8F0]" />
      </div>
    </article>
  )
}

export default function DashboardStats({ stats = [], isLoading = false, className }) {
  return (
    <section dir="rtl" className={className} aria-label="إحصائيات لوحة التحكم">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          if (stat.source === 'api' && isLoading) {
            return <DashboardStatSkeleton key={stat.key} />
          }

          return (
            <DashboardStatCard
              key={stat.key}
              label={stat.label}
              value={stat.value}
              trend={stat.trend}
              trendVariant={stat.trendVariant}
              icon={(props) => <DashboardStatIcon name={stat.icon} {...props} />}
              iconBg={stat.iconBg}
              iconColor={stat.iconColor}
            />
          )
        })}
      </div>
    </section>
  )
}
