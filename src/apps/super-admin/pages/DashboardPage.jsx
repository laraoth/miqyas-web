import {
  DashboardOverview,
  DashboardStats,
  WelcomeBanner,
} from '../features/dashboard/index.js'

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-2 p-2">
      <WelcomeBanner />
      <DashboardStats />
      <DashboardOverview />
    </div>
  )
}
