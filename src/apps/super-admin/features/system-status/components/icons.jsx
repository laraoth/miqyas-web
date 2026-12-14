export function RefreshIcon({ className }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182"
      />
    </svg>
  )
}

export function CheckCircleFilledIcon({ className }) {
  return (
    <svg className={className} width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm4.3 7.7l-5.5 5.5a1 1 0 01-1.4 0l-2.8-2.8a1 1 0 111.4-1.4l2.1 2.1 4.8-4.8a1 1 0 011.4 1.4z" />
    </svg>
  )
}

export function CodeIcon({ className }) {
  return (
    <svg className={className} width="20" height="16" viewBox="0 0 20 16" fill="currentColor" aria-hidden="true">
      <path d="M6.5 1L1 8l5.5 7h2L4 8l4.5-7h-2zm7 0h-2L7 8l4.5 7h2L17 8l-3.5-7z" />
    </svg>
  )
}

export function DatabaseIcon({ className }) {
  return (
    <svg className={className} width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
      <path d="M7 0C3.134 0 0 1.343 0 3v2c0 1.657 3.134 3 7 3s7-1.343 7-3V3c0-1.657-3.134-3-7-3zm0 12c-3.866 0-7-1.343-7-3v3c0 1.657 3.134 3 7 3s7-1.343 7-3v-3c0 1.657-3.866 3-7 3zM0 7v2c0 1.657 3.134 3 7 3s7-1.343 7-3V7c0 1.657-3.866 3-7 3S0 8.657 0 7z" />
    </svg>
  )
}

export function UserIcon({ className }) {
  return (
    <svg className={className} width="20" height="16" viewBox="0 0 20 16" fill="currentColor" aria-hidden="true">
      <path d="M10 0a4 4 0 100 8 4 4 0 000-8zM0 14c0-3.314 4.477-6 10-6s10 2.686 10 6v2H0v-2z" />
    </svg>
  )
}

export function BellOutlineIcon({ className }) {
  return (
    <svg className={className} width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
      <path d="M7 16a2 2 0 002-2H5a2 2 0 002 2zm7-4V7a7 7 0 10-14 0v5L0 14v1h14v-1l-1-2z" />
    </svg>
  )
}

export function UptimeIcon({ className }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 5v5.25l4.5 2.67-.75 1.23L11 13V7h2z" />
    </svg>
  )
}

export function ShieldIcon({ className }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1l9 4v6c0 5.25-3.75 10.15-9 11-5.25-.85-9-5.75-9-11V5l9-4z" />
    </svg>
  )
}

export function GaugeIcon({ className }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3a9 9 0 00-9 9h2a7 7 0 1112.45 4.45l-1.41 1.41A9 9 0 1012 3zm0 4v5l3.5 2-.9 1.45L10 13V7h2z" />
    </svg>
  )
}

export function ChartIcon({ className }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 13h4v8H3v-8zm7-6h4v14h-4V7zm7 3h4v11h-4V10z" />
    </svg>
  )
}

export function HistoryIcon({ className }) {
  return (
    <svg className={className} width="20" height="16" viewBox="0 0 20 16" fill="currentColor" aria-hidden="true">
      <path d="M10 0a8 8 0 100 16 8 8 0 000-16zm0 2a6 6 0 110 12A6 6 0 0110 2zm-.5 3v3.5l3 1.8.8-1.3-2.3-1.4V5H9.5z" />
    </svg>
  )
}

const SERVICE_ICONS = {
  code: CodeIcon,
  database: DatabaseIcon,
  user: UserIcon,
  bell: BellOutlineIcon,
}

const METRIC_ICONS = {
  uptime: UptimeIcon,
  shield: ShieldIcon,
  gauge: GaugeIcon,
}

export function ServiceIcon({ name, className }) {
  const Icon = SERVICE_ICONS[name]
  return Icon ? <Icon className={className} /> : null
}

export function MetricIcon({ name, className }) {
  const Icon = METRIC_ICONS[name]
  return Icon ? <Icon className={className} /> : null
}
