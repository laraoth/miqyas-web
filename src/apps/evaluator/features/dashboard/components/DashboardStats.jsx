import DashboardStatCard from './DashboardStatCard.jsx'
import { STAT_ICONS } from './DashboardStatsIcons.jsx'

export default function DashboardStats({ stats = [], isLoading = false, className }) {
  return (
    <section dir="rtl" className={className} aria-label="إحصائيات لوحة التحكم">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat) => {
          const Icon = STAT_ICONS[stat.icon]

          return (
            <DashboardStatCard
              key={stat.key}
              {...stat}
              value={isLoading ? '—' : stat.value}
              icon={Icon}
            />
          )
        })}
      </div>
    </section>
  )
}
