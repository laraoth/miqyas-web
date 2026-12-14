import { cn } from '@/common/utils/cn.js'
import GroupsOverview from './GroupsOverview.jsx'
import RecentExams from './RecentExams.jsx'
import RecentUsersTable from './RecentUsersTable.jsx'

export default function DashboardOverview({
  recentUsers = [],
  recentExams = [],
  groups = [],
  isLoading = false,
  className,
}) {
  return (
    <section
      dir="rtl"
      className={cn(
        'grid grid-cols-1 gap-2 xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-2',
        className,
      )}
      aria-label="نظرة عامة على لوحة التحكم"
    >
      <div className="flex min-w-0 flex-col gap-2">
        <RecentUsersTable users={recentUsers} isLoading={isLoading} />
        <RecentExams exams={recentExams} isLoading={isLoading} />
      </div>

      <aside className="flex min-w-0 flex-col gap-2">
        <GroupsOverview groups={groups} isLoading={isLoading} />
      </aside>
    </section>
  )
}
