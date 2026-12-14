import { Link } from 'react-router-dom'
import { Button, Input, LockIcon, MailIcon } from '@/common/components'
import { cn } from '@/common/utils/cn.js'
import { useT } from '@/common/i18n/useT.js'
import { useAcceptInvite } from '../hooks/useAcceptInvite.js'
import {
  authCardClassName,
  authInputClassName,
  authLabelClassName,
  authSubmitButtonClassName,
  fieldIconClassName,
} from './authFormStyles.js'

export default function AcceptInviteForm({ className }) {
  const t = useT()
  const {
    form,
    fieldErrors,
    apiError,
    isLoading,
    updateField,
    handleSubmit,
  } = useAcceptInvite()

  return (
    <div className={cn(authCardClassName, className)}>
      <div className="mb-3 text-center">
        <h2 className="text-[1.375rem] font-bold leading-tight text-neutral-900">
          {t('auth.inviteTitle')}
        </h2>
        <p className="mx-auto mt-1 max-w-[18rem] text-[0.8125rem] leading-snug text-tertiary-400">
          {t('auth.inviteBody')}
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

        <Input
          label={t('field.token')}
          type="text"
          name="token"
          autoComplete="off"
          placeholder={t('auth.tokenPlaceholder')}
          dir="ltr"
          value={form.token}
          onChange={(event) => updateField('token', event.target.value)}
          error={fieldErrors.token}
          disabled={isLoading}
          startIcon={<LockIcon className={fieldIconClassName} />}
          className={cn(authInputClassName, 'pr-4')}
          labelClassName={authLabelClassName}
          wrapperClassName="gap-1.5"
        />

        <Input
          label={t('field.password')}
          type="password"
          name="password"
          autoComplete="new-password"
          placeholder="••••••••"
          dir="ltr"
          value={form.password}
          onChange={(event) => updateField('password', event.target.value)}
          error={fieldErrors.password}
          disabled={isLoading}
          startIcon={<LockIcon className={fieldIconClassName} />}
          className={authInputClassName}
          labelClassName={authLabelClassName}
          wrapperClassName="gap-1.5"
        />

        <Input
          label={t('field.password_confirmation')}
          type="password"
          name="passwordConfirmation"
          autoComplete="new-password"
          placeholder="••••••••"
          dir="ltr"
          value={form.passwordConfirmation}
          onChange={(event) => updateField('passwordConfirmation', event.target.value)}
          error={fieldErrors.passwordConfirmation}
          disabled={isLoading}
          startIcon={<LockIcon className={fieldIconClassName} />}
          className={authInputClassName}
          labelClassName={authLabelClassName}
          wrapperClassName="gap-1.5"
        />

        <Button
          type="submit"
          size="lg"
          isLoading={isLoading}
          className={authSubmitButtonClassName}
        >
          {t('auth.activate')}
        </Button>

        <Link
          to="/login"
          className="text-center text-[0.8125rem] font-medium text-auth-link transition-colors duration-base hover:text-auth-link-hover"
        >
          {t('auth.haveAccount')}
        </Link>
      </form>
    </div>
  )
}
