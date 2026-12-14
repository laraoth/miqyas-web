import { useCallback, useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/common/utils/cn.js'
import UserAvatar from '../../users/components/UserAvatar.jsx'
import MonitoringStatusCard from './MonitoringStatusCard.jsx'
import SessionStatusBadge from './SessionStatusBadge.jsx'
import { ActivityIcon, ClockIcon, CloseIcon, MonitorIcon } from './icons.jsx'

export default function SessionDetailsDrawer({
  isOpen,
  onClose,
  session,
  onViewEvents,
  onViewSanctions,
}) {
  const titleId = useId()
  const [shouldRender, setShouldRender] = useState(isOpen)
  const [isClosing, setIsClosing] = useState(false)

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
      if (event.key === 'Escape') {
        handleClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [shouldRender, handleClose])

  useEffect(() => {
    if (!shouldRender) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [shouldRender])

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
              <MonitorIcon className="scale-90 text-[#14B8A6]" />
            </span>
            <div className="flex min-w-0 flex-col items-start">
              <h2 id={titleId} className="text-[15px] font-bold leading-5 text-[#0A192F]">
                تفاصيل الجلسة
              </h2>
              <p className="text-[12px] leading-4 text-[#64748B]">{session.id}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="inline-flex size-3 shrink-0 items-center justify-center rounded-md text-[#94A3B8] transition-colors hover:bg-[#F8FAFC] hover:text-[#64748B]"
            aria-label="إغلاق"
          >
            <CloseIcon className="scale-90" />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-2 overflow-y-auto p-3">
          <MonitoringStatusCard status={session.monitoringStatus} />

          <section className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
            <h3 className="text-[13px] font-semibold leading-5 text-[#0A192F]">
              معلومات الجلسة
            </h3>

            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">الحالة</span>
              <SessionStatusBadge status={session.status} />
            </div>

            <div className="flex items-start justify-between gap-2">
              <span className="shrink-0 text-[11px] font-medium leading-4 text-[#64748B]">
                الاختبار
              </span>
              <span className="text-start text-[12px] font-semibold leading-4 text-[#0A192F]">
                {session.assessmentName}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">
                وقت البدء
              </span>
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {session.startedAt}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">
                وقت الانتهاء
              </span>
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {session.endedAt ?? '—'}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">
                مدة الجلسة
              </span>
              <span className="inline-flex items-center gap-1 text-[12px] font-semibold leading-4 text-[#0A192F]">
                <ClockIcon className="size-3 text-[#64748B]" />
                {session.duration}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">
                عدد الأحداث
              </span>
              <span className="text-[13px] font-bold leading-5 text-[#0A192F]">
                {session.eventCount}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">
                عدد المخالفات
              </span>
              <span
                className={cn(
                  'text-[13px] font-bold leading-5',
                  session.violationCount > 0 ? 'text-[#BE123C]' : 'text-[#0A192F]',
                )}
              >
                {session.violationCount}
              </span>
            </div>
          </section>

          <section className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-white p-2">
            <h3 className="text-[13px] font-semibold leading-5 text-[#0A192F]">المستخدم</h3>
            <div className="flex items-center gap-2">
              <UserAvatar name={session.userName} index={0} />
              <div className="min-w-0 text-start">
                <p className="text-[13px] font-bold leading-5 text-[#0A192F]">
                  {session.userName}
                </p>
                <p className="text-[11px] leading-4 text-[#64748B]" dir="ltr">
                  {session.userEmail}
                </p>
              </div>
            </div>
          </section>

          <button
            type="button"
            onClick={() => onViewEvents?.(session)}
            className={cn(
              'inline-flex h-5 w-full items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white',
              'text-[13px] font-semibold leading-5 text-[#334155]',
              'transition-colors hover:bg-[#F8FAFC]',
            )}
          >
            <ActivityIcon className="size-3 text-[#14B8A6]" />
            <span>عرض أحداث المراقبة ({session.eventCount})</span>
          </button>

          {onViewSanctions ? (
            <button
              type="button"
              onClick={() => onViewSanctions(session)}
              className={cn(
                'inline-flex h-5 w-full items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white',
                'text-[13px] font-semibold leading-5 text-[#334155]',
                'transition-colors hover:bg-[#F8FAFC]',
              )}
            >
              <span>عرض العقوبات</span>
            </button>
          ) : null}
        </div>
      </aside>
    </div>,
    document.body,
  )
}
