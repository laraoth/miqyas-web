import { useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import { useT } from '@/common/i18n/useT.js'

function SessionStatusBadge({ isActive }) {
  const t = useT()

  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium',
        isActive ? 'bg-[#D1FAE5] text-[#047857]' : 'bg-[#F1F5F9] text-[#64748B]',
      )}
    >
      {isActive ? t('account.session.active') : t('account.session.ended')}
    </span>
  )
}

export default function SessionsTab({
  sessions,
  isLoading,
  isSubmitting,
  error,
  onRevokeSession,
  onRevokeAllSessions,
}) {
  const t = useT()
  const [confirmAllOpen, setConfirmAllOpen] = useState(false)
  const columns = [
    t('account.col.ip'),
    t('account.col.device'),
    t('account.col.loginAt'),
    t('account.col.lastActivity'),
    t('account.col.status'),
    '',
  ]

  const handleRevokeAll = async () => {
    try {
      await onRevokeAllSessions?.()
      setConfirmAllOpen(false)
    } catch {
      // Error handled by parent.
    }
  }

  if (isLoading) {
    return <p className="text-sm text-[#64748B]">{t('account.loadingSessions')}</p>
  }

  return (
    <div className="flex flex-col gap-2">
      {error ? (
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
          {error}
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-2">
        <p className="text-[13px] text-[#64748B]">{t('account.sessionsHint')}</p>
        <button
          type="button"
          onClick={() => setConfirmAllOpen(true)}
          disabled={isSubmitting || sessions.length === 0}
          className="inline-flex h-4 shrink-0 items-center rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-2 text-[12px] font-medium text-[#B91C1C] transition-colors hover:bg-[#FEE2E2] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {t('account.revokeAll')}
        </button>
      </div>

      <section className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC]">
                {columns.map((label, index) => (
                  <th
                    key={label || `actions-${index}`}
                    className="px-3 py-2 text-start text-[12px] font-semibold text-[#64748B]"
                  >
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sessions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-3 py-6 text-center text-sm text-[#64748B]">
                    {t('account.noLoginSessions')}
                  </td>
                </tr>
              ) : (
                sessions.map((session) => (
                  <tr key={session.id} className="border-t border-[#E2E8F0]">
                    <td className="px-3 py-2 text-[12px] text-[#0A192F]" dir="ltr">
                      {session.ipAddress}
                    </td>
                    <td className="max-w-[220px] px-3 py-2">
                      <p className="truncate text-[12px] text-[#0A192F]" dir="ltr">
                        {session.userAgent}
                      </p>
                    </td>
                    <td className="px-3 py-2 text-[12px] text-[#64748B]">{session.loginAt}</td>
                    <td className="px-3 py-2 text-[12px] text-[#64748B]">
                      {session.lastActivityAt}
                    </td>
                    <td className="px-3 py-2">
                      <SessionStatusBadge isActive={session.isActive} />
                    </td>
                    <td className="px-3 py-2">
                      <button
                        type="button"
                        onClick={() => onRevokeSession?.(session.id)}
                        disabled={isSubmitting}
                        className="text-[12px] font-medium text-[#EF4444] transition-colors hover:text-[#B91C1C] disabled:opacity-50"
                      >
                        {t('account.revoke')}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <Modal
        isOpen={confirmAllOpen}
        onClose={() => setConfirmAllOpen(false)}
        size="sm"
        className="max-w-[420px] overflow-hidden rounded-xl border-[#E2E8F0]"
        contentClassName="!flex-none overflow-visible p-0"
      >
        <div className="flex flex-col gap-2 p-3">
          <h3 className="text-[15px] font-bold text-[#0A192F]">{t('account.revokeAllConfirmTitle')}</h3>
          <p className="text-[13px] leading-5 text-[#64748B]">{t('account.revokeAllConfirmBody')}</p>
          <div className="flex items-center justify-start gap-2">
            <button
              type="button"
              onClick={handleRevokeAll}
              disabled={isSubmitting}
              className="inline-flex h-4 items-center rounded-lg bg-[#EF4444] px-3 text-[13px] font-semibold text-white disabled:opacity-60"
            >
              {isSubmitting ? t('account.revoking') : t('account.revokeAllConfirm')}
            </button>
            <button
              type="button"
              onClick={() => setConfirmAllOpen(false)}
              className="inline-flex h-4 items-center rounded-lg border border-[#E2E8F0] px-3 text-[13px] font-medium text-[#0A192F]"
            >
              {t('account.cancel')}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
