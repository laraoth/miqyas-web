import { cn } from '@/common/utils/cn.js'
import PendingManualEvaluationsTable from './PendingManualEvaluationsTable.jsx'
import RecentExamsTable from './RecentExamsTable.jsx'
import ResultPublicationStatus from './ResultPublicationStatus.jsx'

export default function DashboardOverview({
  pendingEvaluations = [],
  recentExams = [],
  publicationSegments = [],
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
        <PendingManualEvaluationsTable
          evaluations={pendingEvaluations}
          isLoading={isLoading}
        />
        <RecentExamsTable exams={recentExams} isLoading={isLoading} />
      </div>

      <aside className="flex min-w-0 flex-col gap-2">
        <ResultPublicationStatus segments={publicationSegments} isLoading={isLoading} />
      </aside>
    </section>
  )
}
