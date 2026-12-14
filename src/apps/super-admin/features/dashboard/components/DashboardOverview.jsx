import { cn } from '@/common/utils/cn.js'
import DashboardPlatformStatus from './DashboardPlatformStatus.jsx'
import DashboardRecentActivity from './DashboardRecentActivity.jsx'
import DashboardRecentOrganizations from './DashboardRecentOrganizations.jsx'

export default function DashboardOverview({ className }) {
  return (
    <section
      dir="rtl"
      className={cn(
        'grid grid-cols-1 gap-2 xl:grid-cols-[minmax(0,1fr)_300px] xl:gap-2',
        className,
      )}
      aria-label="نظرة عامة على المنصة"
    >
      <DashboardRecentOrganizations className="min-w-0" />

      <aside className="flex min-w-0 flex-col gap-2">
        <DashboardPlatformStatus />
        <DashboardRecentActivity />
      </aside>
    </section>
  )
}
