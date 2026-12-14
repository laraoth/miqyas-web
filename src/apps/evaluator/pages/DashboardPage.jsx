import { useEvaluatorDashboard } from '../features/dashboard/hooks/useEvaluatorDashboard.js'
import {
  DashboardOverview,
  DashboardPageHeader,
  DashboardStats,
  WelcomeBanner,
} from '../features/dashboard/index.js'

export default function DashboardPage() {
  const {
    greetingName,
    stats,
    pendingEvaluations,
    recentExams,
    publicationSegments,
    isLoading,
    error,
  } = useEvaluatorDashboard()

  return (
    <div className="flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6">
      <DashboardPageHeader />
      <WelcomeBanner greetingName={greetingName} />
      {error ? (
        <p dir="rtl" className="text-start text-sm text-[#DC2626]">
          {error}
        </p>
      ) : null}
      <DashboardStats stats={stats} isLoading={isLoading} />
      <DashboardOverview
        pendingEvaluations={pendingEvaluations}
        recentExams={recentExams}
        publicationSegments={publicationSegments}
        isLoading={isLoading}
      />
    </div>
  )
}
