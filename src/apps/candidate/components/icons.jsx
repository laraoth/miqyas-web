import { cn } from '@/common/utils/cn.js'

export function CandidateShieldIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('size-5', className)} aria-hidden>
      <path
        d="M12 3 5 6v5c0 4.5 2.8 7.8 7 9 4.2-1.2 7-4.5 7-9V6l-7-3Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M9.5 12.2 11.2 14l3.4-3.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export function RefreshIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('size-4', className)} aria-hidden>
      <path
        d="M20 12a8 8 0 1 1-2.2-5.5M20 5v5h-5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function GridIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('size-5', className)} aria-hidden>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  )
}

export function ChartIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('size-5', className)} aria-hidden>
      <path d="M5 19V10M12 19V5M19 19v-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function GearIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('size-5', className)} aria-hidden>
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M12 3.5v2.2M12 18.3v2.2M4.9 7.1l1.6 1.5M17.5 15.4l1.6 1.5M3.5 12h2.2M18.3 12h2.2M4.9 16.9l1.6-1.5M17.5 8.6l1.6-1.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function ClockIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('size-4', className)} aria-hidden>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 8v4.5L15 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export function ChevronIcon({ className, direction = 'start' }) {
  const flip = direction === 'end' ? 'rotate-180' : ''
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('size-4', flip, className)} aria-hidden>
      <path d="M14.5 6 9 12l5.5 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function FlagIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('size-4', className)} aria-hidden>
      <path d="M6 21V4.5M6 4.5h9.5l-1.8 3.2 1.8 3.3H6" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  )
}

export function CheckIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('size-4', className)} aria-hidden>
      <path d="m6.5 12.5 3.2 3.2 7.8-7.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('size-4', className)} aria-hidden>
      <path d="M19 12H5M10 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function CameraIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('size-5', className)} aria-hidden>
      <rect x="3.5" y="7" width="13" height="11" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M16.5 11.5 20.5 9v8l-4-2.5" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  )
}

export function MicIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('size-4', className)} aria-hidden>
      <rect x="9" y="3.5" width="6" height="11" rx="3" stroke="currentColor" strokeWidth="1.7" />
      <path d="M6.5 11a5.5 5.5 0 0 0 11 0M12 16.5V20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export function LockIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('size-4', className)} aria-hidden>
      <rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8 10V7.5a4 4 0 0 1 8 0V10" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  )
}

export function InfoIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('size-4', className)} aria-hidden>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 10.5V16M12 7.8v.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function SparkleIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('size-4', className)} aria-hidden>
      <path
        d="M12 3.5 13.4 9l5.6 1.4L13.4 12 12 17.5 10.6 12 5 10.4 10.6 9 12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function BanIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('size-4', className)} aria-hidden>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.7" />
      <path d="m7.2 7.2 9.6 9.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export function PaperclipIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('size-4', className)} aria-hidden>
      <path
        d="m8.5 12.5 5.2-5.2a2.7 2.7 0 1 1 3.8 3.8l-7 7a4 4 0 0 1-5.7-5.7l6.8-6.8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function UploadDocIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn('size-8', className)} aria-hidden>
      <path d="M8 3.5h6l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-8.5A1.5 1.5 0 0 1 7 20V5A1.5 1.5 0 0 1 8.5 3.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 3.5V8h4.5M12 17v-6M9.5 13.5 12 11l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
