import { cn } from '@/common/utils/cn.js'
import { useT } from '@/common/i18n/useT.js'
import BrandLogo from '@/common/brand/BrandLogo.jsx'

function QuoteIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 32"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M0 16V8C0 3.58 3.58 0 8 0h4v12H8c-2.21 0-4 1.79-4 4v4H0zm20 0V8c0-4.42 3.58-8 8-8h4v12h-4c-2.21 0-4 1.79-4 4v4h-4z" />
    </svg>
  )
}

function FloatingCard({ value, label, icon, className }) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 rounded-2xl border border-auth-glass-border',
        'bg-auth-glass px-4 py-3 shadow-lg backdrop-blur-md',
        className,
      )}
    >
      {icon}
      <div className="text-end">
        <p className="text-body-sm font-bold leading-tight text-ink-inverse">
          {value}
        </p>
        <p className="text-caption text-white/50">{label}</p>
      </div>
    </div>
  )
}

function TealRingIcon() {
  return (
    <div className="relative flex size-10 shrink-0 items-center justify-center">
      <svg className="size-10 -rotate-90" viewBox="0 0 40 40" aria-hidden="true">
        <circle
          cx="20"
          cy="20"
          r="15"
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="3"
        />
        <circle
          cx="20"
          cy="20"
          r="15"
          fill="none"
          stroke="currentColor"
          className="text-secondary-400"
          strokeWidth="3"
          strokeDasharray="72 100"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

function BlueShieldIcon() {
  return (
    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-500/40">
      <svg
        className="size-5 text-primary-200"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
        />
      </svg>
    </div>
  )
}

export default function AuthBrandingPanel({ className }) {
  const t = useT()

  return (
    <div
      className={cn(
        'relative flex h-full flex-col overflow-hidden',
        'bg-[radial-gradient(ellipse_at_55%_38%,theme(colors.primary.700),theme(colors.primary.950)_55%,theme(colors.primary.950)_100%)]',
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,theme(colors.secondary.500/15),transparent_50%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,theme(colors.action.auth/20),transparent_45%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center px-8 pt-10 text-center lg:pt-12">
        <BrandLogo variant="dark" imgClassName="h-12 max-w-[220px] sm:h-14" />
        <p className="mt-3 text-body-sm text-white/45">{t('auth.brandSubtitle')}</p>
      </div>

      <div className="relative z-10 hidden flex-1 lg:block">
        <FloatingCard
          value="98.5%"
          label={t('auth.accuracy')}
          icon={<TealRingIcon />}
          className="absolute end-[10%] top-[18%]"
        />
        <FloatingCard
          value={t('auth.secured')}
          label={t('auth.encryption')}
          icon={<BlueShieldIcon />}
          className="absolute start-[8%] top-[38%]"
        />
      </div>

      <div className="relative z-10 mt-auto hidden px-8 pb-10 lg:block">
        <div
          className={cn(
            'relative rounded-2xl border border-auth-glass-border',
            'bg-auth-glass px-6 py-6 backdrop-blur-md',
          )}
        >
          <QuoteIcon className="absolute end-5 top-5 size-8 text-auth-quote/80" />
          <p className="pe-10 text-body-sm leading-relaxed text-white/60">
            {t('auth.quote')}
          </p>
          <div className="mt-5 flex items-center justify-start gap-3">
            <div
              className="size-10 shrink-0 rounded-full border border-white/20 bg-white/10"
              aria-hidden="true"
            />
            <div className="text-end">
              <p className="text-body-sm font-semibold text-ink-inverse">
                {t('auth.quoteName')}
              </p>
              <p className="text-caption text-white/40">
                {t('auth.quoteRole')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
