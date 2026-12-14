import { cn } from '@/common/utils/cn.js'
import BrandLogo from '@/common/brand/BrandLogo.jsx'

function DecorativeRing({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 600 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle
        cx="300"
        cy="300"
        r="280"
        stroke="currentColor"
        strokeWidth="1"
        className="text-white"
        strokeOpacity="0.08"
      />
      <circle
        cx="300"
        cy="300"
        r="248"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-secondary-400"
        strokeOpacity="0.18"
      />
      <circle
        cx="300"
        cy="300"
        r="216"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="132 1224"
        strokeLinecap="round"
        className="text-secondary-400"
        strokeOpacity="0.42"
      />
    </svg>
  )
}

export default function AuthCenteredLayout({ children, className }) {
  return (
    <div
      className={cn(
        'relative flex h-screen min-h-screen items-center justify-center overflow-hidden px-4',
        'bg-gradient-to-b from-primary-700 via-primary-800 to-primary-950',
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,theme(colors.secondary.400/14),transparent_58%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_115%,theme(colors.primary.600/22),transparent_62%)]"
        aria-hidden="true"
      />

      <DecorativeRing className="pointer-events-none absolute left-1/2 top-[48%] size-[min(92vw,600px)] -translate-x-1/2 -translate-y-1/2 text-secondary-400" />

      <div className="relative z-10 flex w-full max-w-[420px] shrink-0 flex-col items-center gap-4">
        <BrandLogo variant="dark" imgClassName="h-10 max-w-[180px]" />
        {children}
      </div>
    </div>
  )
}
