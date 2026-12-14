export function TotalUsersIcon({ className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 25 20" fill="currentColor" aria-hidden="true">
      <path d="M12.5 10a4.375 4.375 0 100-8.75 4.375 4.375 0 000 8.75zM2.5 18.125a7.5 7.5 0 0115 0H2.5zM20 8.75a3.125 3.125 0 110-6.25 3.125 3.125 0 010 6.25zM22.5 18.125a6.25 6.25 0 00-5-2.45 7.475 7.475 0 013.75-1.45 6.25 6.25 0 011.25 3.9h0z" />
    </svg>
  )
}

export function ActiveUsersIcon({ className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 25 20" fill="currentColor" aria-hidden="true">
      <path d="M12.5 10a4.375 4.375 0 100-8.75 4.375 4.375 0 000 8.75zM2.5 18.125a7.5 7.5 0 0115 0H2.5z" />
      <path d="M21.25 6.25a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM22.5 15.625a5 5 0 00-3.75-1.875 5.625 5.625 0 012.5-.625 5 5 0 012.5 2.5v0z" />
    </svg>
  )
}

export function ActiveGroupsIcon({ className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 23 20" fill="currentColor" aria-hidden="true">
      <path d="M11.5 2L2 7.5 11.5 13l9.5-5.5L11.5 2zm0 11L2 7.5v5L11.5 18l9.5-5.5v-5L11.5 13z" />
    </svg>
  )
}

export function OngoingTestsIcon({ className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 23 20" fill="currentColor" aria-hidden="true">
      <path d="M4 2h15a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V4a2 2 0 012-2zm2 4v2h11V6H6zm0 4v2h7v-2H6z" />
    </svg>
  )
}

export function FinalizedResultsIcon({ className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

export function AveragePercentageIcon({ className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  )
}

const ICONS = {
  finalizedResults: FinalizedResultsIcon,
  averagePercentage: AveragePercentageIcon,
  totalUsers: TotalUsersIcon,
  activeUsers: ActiveUsersIcon,
  activeGroups: ActiveGroupsIcon,
  ongoingTests: OngoingTestsIcon,
}

export function DashboardStatIcon({ name, className }) {
  const Icon = ICONS[name] ?? FinalizedResultsIcon
  return <Icon className={className} />
}
