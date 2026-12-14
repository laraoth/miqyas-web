import { useCallback, useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/common/utils/cn.js'
import { useSessionSanctionList } from '../../penalties/hooks/useSessionSanctionList.js'
import SanctionStatusBadge from '../../penalties/components/SanctionStatusBadge.jsx'
import VoidSanctionModal from '../../penalties/components/modals/VoidSanctionModal.jsx'
import { ScaleIcon } from '../../penalties/components/icons.jsx'
import { CloseIcon } from './icons.jsx'

export default function SessionSanctionsDrawer({
  isOpen,
  onClose,
  session,
  canVoid = true,
}) {
  const titleId = useId()
  const [shouldRender, setShouldRender] = useState(isOpen)
  const [isClosing, setIsClosing] = useState(false)
  const [voidingSanction, setVoidingSanction] = useState(null)

  const {
    sanctions,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    refetch,
    voidSanction,
  } = useSessionSanctionList(
    session?.id,
    {
      candidateId: session?.userId,
      candidateName: session?.userName,
    },
    { enabled: isOpen && Boolean(session?.id) },
  )

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true)
      setIsClosing(false)
    } else if (shouldRender) {
      setIsClosing(true)
      const timer = setTimeout(() => {
        setShouldRender(false)
        setIsClosing(false)
      }, 200)
      return () => clearTimeout(timer)
    }
  }, [isOpen, shouldRender])

  const handleClose = useCallback(() => {
    onClose?.()
  }, [onClose])

  useEffect(() => {
    if (!shouldRender) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !voidingSanction) {
        handleClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handleClose, shouldRender, voidingSanction])

  useEffect(() => {
    if (!shouldRender) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [shouldRender])

  const handleVoid = async (_sanction, reason) => {
    await voidSanction(voidingSanction.id, reason)
    setVoidingSanction(null)
  }

  if (!shouldRender || !session) return null

  return createPortal(
    <div className="fixed inset-0 z-50">
      <div
        className={cn(
          'absolute inset-0 bg-primary-950/50 backdrop-blur-[1px]',
          isClosing ? 'animate-fade-out' : 'animate-fade-in',
        )}
        aria-hidden="true"
        onClick={handleClose}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        dir="rtl"
        className={cn(
          'absolute inset-y-0 end-0 flex w-full max-w-[420px] flex-col border-s border-[#E2E8F0] bg-white shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] transition-transform duration-200 ease-out',
          isClosing ? 'translate-x-full' : 'translate-x-0',
        )}
      >
        <div className="flex items-start justify-between gap-2 border-b border-[#E2E8F0] px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="flex size-4 shrink-0 items-center justify-center rounded-lg bg-[rgba(20,184,166,0.1)] text-[#14B8A6]">
              <ScaleIcon className="scale-90 text-[#14B8A6]" />
            </span>
            <div className="flex min-w-0 flex-col items-start">
              <h2 id={titleId} className="text-[15px] font-bold leading-5 text-[#0A192F]">
                عقوبات الجلسة
              </h2>
              <p className="text-[12px] leading-4 text-[#64748B]">
                {session.userName} — {isLoading ? '...' : `${sanctions.length} عقوبة`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => refetch()}
              disabled={isLoading}
              className="rounded-md px-2 py-1 text-[11px] font-semibold text-[#14B8A6] hover:bg-[#F0FDFA] disabled:opacity-60"
            >
              تحديث
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="inline-flex size-3 shrink-0 items-center justify-center rounded-md text-[#94A3B8] transition-colors hover:bg-[#F8FAFC] hover:text-[#64748B]"
              aria-label="إغلاق"
            >
              <CloseIcon className="scale-90" />
            </button>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-2 overflow-y-auto p-3">
          {error ? (
            <p className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-2 py-2 text-[12px] text-[#B91C1C]">
              {error}
            </p>
          ) : null}

          {successMessage ? (
            <p className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-2 py-2 text-[12px] text-[#15803D]">
              {successMessage}
            </p>
          ) : null}

          {isLoading ? (
            <p className="rounded-xl border border-dashed border-[#E2E8F0] px-2 py-4 text-center text-[12px] leading-4 text-[#94A3B8]">
              جاري تحميل العقوبات...
            </p>
          ) : sanctions.length === 0 ? (
            <p className="rounded-xl border border-dashed border-[#E2E8F0] px-2 py-4 text-center text-[12px] leading-4 text-[#94A3B8]">
              لا توجد عقوبات مطبّقة على هذه الجلسة.
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {sanctions.map((sanction) => (
                <li
                  key={sanction.id}
                  className="rounded-xl border border-[#E2E8F0] bg-white p-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                        {sanction.violationLabel}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-4 text-[#64748B]">
                        {sanction.penaltyLabel}
                        {sanction.points ? ` — ${sanction.points} نقطة` : ''}
                      </p>
                      <p className="mt-0.5 text-[10px] text-[#94A3B8]">{sanction.appliedAt}</p>
                    </div>
                    <SanctionStatusBadge status={sanction.status} />
                  </div>
                  {canVoid && sanction.status !== 'voided' ? (
                    <button
                      type="button"
                      onClick={() => setVoidingSanction(sanction)}
                      className="mt-2 rounded-lg border border-[#FECACA] px-2 py-1 text-[11px] font-semibold text-[#B91C1C] hover:bg-[#FEF2F2]"
                    >
                      إلغاء العقوبة
                    </button>
                  ) : null}
                  {sanction.status === 'voided' && sanction.voidReason ? (
                    <p className="mt-1 text-[11px] leading-4 text-[#64748B]">
                      السبب: {sanction.voidReason}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>

      <VoidSanctionModal
        isOpen={Boolean(voidingSanction)}
        onClose={() => setVoidingSanction(null)}
        sanction={voidingSanction}
        onConfirm={handleVoid}
        isSubmitting={isSubmitting}
      />
    </div>,
    document.body,
  )
}
