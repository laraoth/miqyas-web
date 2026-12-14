import { Link } from 'react-router-dom'
import { Button, Input, MailIcon } from '@/common/components'
import { cn } from '@/common/utils/cn.js'
import { useT } from '@/common/i18n/useT.js'
import { useForgotPassword } from '../hooks/useForgotPassword.js'
import {
  authCardClassName,
  authInputClassName,
  authLabelClassName,
  authSubmitButtonClassName,
  fieldIconClassName,
} from './authFormStyles.js'

export default function ForgotPasswordForm({ className }) {
  const t = useT()
  const {
    form,
    fieldErrors,
    apiError,
    successMessage,
    devMailHint,
    isLoading,
    updateField,
    handleSubmit,
  } = useForgotPassword()

  return (
    <div className={cn(authCardClassName, className)}>
      <div className="mb-3 text-center">
        <h2 className="text-[1.375rem] font-bold leading-tight text-neutral-900">
          {t('auth.forgotTitle')}
        </h2>
        <p className="mx-auto mt-1 max-w-[18rem] text-[0.8125rem] leading-snug text-tertiary-400">
          {t('auth.forgotBody')}
        </p>
      </div>

      {successMessage ? (
        <div className="flex flex-col gap-4">
          <div
            className="rounded-lg border border-status-success/20 bg-status-success/5 px-3 py-3 text-[0.8125rem] leading-relaxed text-status-success"
            role="status"
          >
            {successMessage}
          </div>
          {devMailHint && (
            <p className="text-[0.75rem] leading-relaxed text-tertiary-500">
              {devMailHint}{' '}
              <a
                href="http://localhost:8025"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-auth-link hover:text-auth-link-hover"
              >
                {t('auth.openMailpit')}
              </a>
            </p>
          )}
          <Link
            to="/login"
            className="text-center text-[0.8125rem] font-medium text-auth-link transition-colors duration-base hover:text-auth-link-hover"
          >
            {t('auth.backToLogin')}
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2.5" noValidate>
          {apiError && (
            <div
              className="rounded-lg border border-status-error/20 bg-status-error/5 px-3 py-2 text-[0.8125rem] leading-snug text-status-error"
              role="alert"
            >
              {apiError}
            </div>
          )}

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
            className={cn(authInputClassName, 'pr-4')}
            labelClassName={authLabelClassName}
            wrapperClassName="gap-1.5"
          />

          <Button
            type="submit"
            size="lg"
            isLoading={isLoading}
            className={authSubmitButtonClassName}
          >
            {t('auth.sendReset')}
          </Button>

          <Link
            to="/login"
            className="text-center text-[0.8125rem] font-medium text-auth-link transition-colors duration-base hover:text-auth-link-hover"
          >
            {t('auth.backToLogin')}
          </Link>
        </form>
      )}
    </div>
  )
}
