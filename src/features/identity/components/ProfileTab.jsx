import { useEffect, useId, useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { useT } from '@/common/i18n/useT.js'
import { getStatusLabel, getUserTypeLabel } from '../constants/identityLabels.js'

function Field({ label, children, className }) {
  return (
    <div className={cn('flex flex-col items-start gap-0.5', className)}>
      <span className="text-[11px] font-medium leading-4 text-[#64748B]">{label}</span>
      {children}
    </div>
  )
}

function ReadOnlyValue({ children, dir }) {
  return (
    <span className="text-[13px] font-semibold leading-5 text-[#0A192F]" dir={dir}>
      {children}
    </span>
  )
}

const inputClassName =
  'h-4 w-full rounded-lg border border-[#E2E8F0] bg-white px-2 text-[13px] leading-5 text-[#0A192F] focus:border-[#14B8A6] focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20'

export default function ProfileTab({ profile, isLoading, isSubmitting, error, onSave }) {
  const t = useT()
  const formId = useId()
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    externalEmployeeId: '',
  })
  const [saveMessage, setSaveMessage] = useState('')

  useEffect(() => {
    if (profile) {
      setForm({
        firstName: profile.firstName ?? '',
        lastName: profile.lastName ?? '',
        externalEmployeeId: profile.externalEmployeeId ?? '',
      })
    }
  }, [profile])

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setSaveMessage('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaveMessage('')

    try {
      await onSave?.(form)
      setSaveMessage(t('account.saved'))
    } catch {
      // Error handled by parent.
    }
  }

  if (isLoading) {
    return <p className="text-sm text-[#64748B]">{t('account.loadingProfile')}</p>
  }

  if (!profile) {
    return <p className="text-sm text-[#64748B]">{t('account.profileMissing')}</p>
  }

  return (
    <div className="flex flex-col gap-2">
      {error ? (
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
          {error}
        </div>
      ) : null}

      {saveMessage ? (
        <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-2 text-sm text-[#15803D]">
          {saveMessage}
        </div>
      ) : null}

      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
        <h2 className="mb-2 text-[14px] font-bold leading-5 text-[#0A192F]">{t('account.accountInfo')}</h2>
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
          <Field label={t('field.email')}>
            <ReadOnlyValue dir="ltr">{profile.email}</ReadOnlyValue>
          </Field>
          <Field label={t('field.user_type')}>
            <ReadOnlyValue>{getUserTypeLabel(profile.userType)}</ReadOnlyValue>
          </Field>
          {profile.readOnly ? (
            <>
              <Field label={t('field.first_name')}>
                <ReadOnlyValue>{profile.firstName || '—'}</ReadOnlyValue>
              </Field>
              <Field label={t('field.last_name')}>
                <ReadOnlyValue>{profile.lastName || '—'}</ReadOnlyValue>
              </Field>
              <Field label={t('field.admin_user_id')}>
                <ReadOnlyValue dir="ltr">{profile.id || '—'}</ReadOnlyValue>
              </Field>
              <Field label={t('field.scope')}>
                <ReadOnlyValue dir="ltr">{profile.scope || 'central'}</ReadOnlyValue>
              </Field>
            </>
          ) : (
            <>
              <Field label={t('field.status')}>
                <ReadOnlyValue>{getStatusLabel(profile.status)}</ReadOnlyValue>
              </Field>
              <Field label={t('field.last_login_at')}>
                <ReadOnlyValue>{profile.lastLoginAt}</ReadOnlyValue>
              </Field>
            </>
          )}
        </div>
      </section>

      {profile.readOnly ? (
        <p className="text-[13px] leading-5 text-[#64748B]">{t('account.readOnlyHint')}</p>
      ) : (
        <form
          id={formId}
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-[0px_1px_2px_rgba(0,0,0,0.05)]"
        >
          <h2 className="mb-2 text-[14px] font-bold leading-5 text-[#0A192F]">{t('account.editData')}</h2>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
            <Field label={t('field.first_name')}>
              <input
                id={`${formId}-firstName`}
                value={form.firstName}
                onChange={updateField('firstName')}
                className={inputClassName}
                required
              />
            </Field>
            <Field label={t('field.last_name')}>
              <input
                id={`${formId}-lastName`}
                value={form.lastName}
                onChange={updateField('lastName')}
                className={inputClassName}
                required
              />
            </Field>
            <Field label={t('field.external_employee_id')} className="md:col-span-2">
              <input
                id={`${formId}-employeeId`}
                value={form.externalEmployeeId}
                onChange={updateField('externalEmployeeId')}
                className={inputClassName}
                dir="ltr"
              />
            </Field>
          </div>

          <div className="mt-3 flex justify-start">
            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                'inline-flex h-4 items-center rounded-lg bg-[#14B8A6] px-3',
                'text-[13px] font-semibold leading-5 text-white',
                'transition-colors hover:bg-[#0D9488] disabled:cursor-not-allowed disabled:opacity-60',
              )}
            >
              {isSubmitting ? t('account.saving') : t('account.save')}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
