import { Link } from 'react-router-dom'
import { Button, Input, LockIcon, MailIcon } from '@/common/components'
import { cn } from '@/common/utils/cn.js'
import LanguageSwitcher from '@/common/i18n/LanguageSwitcher.jsx'
import { useT } from '@/common/i18n/useT.js'
import { isMockAuthEnabled } from '../constants/mockUsers.js'
import { useLogin } from '../hooks/useLogin.js'

const inputClassName = cn(
  'h-11 rounded-xl border border-neutral-200/70 bg-auth-input px-0 py-0 text-body-sm text-neutral-900',
  'placeholder:text-tertiary-400',
  'focus:border-transparent focus:bg-bg-surface focus:ring-2 focus:ring-action-auth/20',
  'shadow-none hover:border-neutral-200',
)

const labelClassName =
  'block w-full text-start text-[0.8125rem] font-medium leading-snug text-neutral-700'

const fieldIconClassName = 'size-4 shrink-0'

function ShieldIcon({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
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
  )
}

export default function LoginForm({ className }) {
  const t = useT()
  const { form, fieldErrors, apiError, isLoading, updateField, handleSubmit } =
    useLogin()

  return (
    <div
      className={cn(
        'h-auto w-full max-w-[420px] shrink-0 rounded-xl bg-bg-surface px-7 py-6',
        'shadow-[0_4px_24px_rgba(10,25,47,0.10),0_1px_3px_rgba(10,25,47,0.06)]',
        className,
      )}
    >
      <div className="mb-3 text-center">
        <h2 className="text-[1.375rem] font-bold leading-tight text-neutral-900">
          {t('auth.welcome')}
        </h2>
        <p className="mx-auto mt-1 max-w-[17.5rem] text-[0.8125rem] leading-snug text-tertiary-400">
          {t('auth.welcomeBody')}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2.5" noValidate>
        {apiError && (
          <div
            className="rounded-lg border border-status-error/20 bg-status-error/5 px-3 py-2 text-[0.8125rem] leading-snug text-status-error"
            role="alert"
          >
            {apiError}
          </div>
        )}

        <div className="flex flex-col gap-2.5">
          <Input
            label={t('field.email')}
            type="email"
            name="email"
            autoComplete="email"
            placeholder="name@company.com"
            dir="ltr"
            value={form.email}
            onChange={(event) => updateField('email', event.target.value)}
            error={fieldErrors.email}
            disabled={isLoading}
            startIcon={<MailIcon className={fieldIconClassName} />}
            className={cn(inputClassName, 'pr-4')}
            labelClassName={labelClassName}
            wrapperClassName="gap-1.5"
          />

          <Input
            label={t('field.password')}
            type="password"
            name="password"
            autoComplete="current-password"
            placeholder="••••••••"
            dir="ltr"
            value={form.password}
            onChange={(event) => updateField('password', event.target.value)}
            error={fieldErrors.password}
            disabled={isLoading}
            startIcon={<LockIcon className={fieldIconClassName} />}
            className={inputClassName}
            labelClassName={labelClassName}
            wrapperClassName="gap-1.5"
          />
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <Link
            to="/forgot-password"
            className="text-[0.8125rem] font-medium text-auth-link transition-colors duration-base hover:text-auth-link-hover"
          >
            {t('auth.forgot')}
          </Link>

          <label className="flex cursor-pointer items-center gap-1.5">
            <input
              type="checkbox"
              checked={form.rememberMe}
              onChange={(event) =>
                updateField('rememberMe', event.target.checked)
              }
              disabled={isLoading}
              className="size-3.5 rounded border-neutral-300 text-action-auth focus:ring-action-auth/30"
            />
            <span className="text-[0.8125rem] text-tertiary-500">{t('auth.remember')}</span>
          </label>
        </div>

        <Button
          type="submit"
          size="lg"
          isLoading={isLoading}
          className={cn(
            'h-11 w-full rounded-xl border-0 text-body font-semibold',
            'bg-action-auth text-ink-inverse hover:bg-action-auth-hover',
            'shadow-[0_4px_14px_rgba(99,102,241,0.32)]',
          )}
        >
          {t('auth.login')}
        </Button>

        {isMockAuthEnabled() ? (
          <div className="rounded-lg border border-[#CCFBF1] bg-[#F0FDFA] px-3 py-2 text-[0.75rem] leading-5 text-[#0F766E]">
            <p className="font-semibold">{t('auth.mockTitle')}</p>
            <p dir="ltr" className="mt-0.5 font-mono">
              candidate@test.com / 123456
            </p>
          </div>
        ) : null}

        <div className="border-t border-neutral-100 pt-2.5">
          <div className="flex items-center justify-center gap-1.5 text-[0.75rem] text-tertiary-400">
            <ShieldIcon className="size-4 shrink-0" />
            <span>{t('auth.secure')}</span>
          </div>
        </div>
        <LanguageSwitcher className="mt-2" />
      </form>
    </div>
  )
}
