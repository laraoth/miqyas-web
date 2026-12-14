import {
  DashboardOverview,
  DashboardStats,
  QuickActions,
  WelcomeBanner,
  useDashboardAnalytics,
} from '../features/dashboard/index.js'

export default function DashboardPage() {
  const {
    greetingName,
    stats,
    recentUsers,
    recentExams,
    groups,
    isLoading,
    error,
  } = useDashboardAnalytics()

  return (
    <div className="flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6">
      <WelcomeBanner greetingName={greetingName} />

      {error ? (
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
          {error}
        </div>
      ) : null}

      <DashboardStats stats={stats} isLoading={isLoading} />
      <QuickActions />
      <DashboardOverview
        recentUsers={recentUsers}
        recentExams={recentExams}
        groups={groups}
        isLoading={isLoading}
      />
    </div>
  )
}
