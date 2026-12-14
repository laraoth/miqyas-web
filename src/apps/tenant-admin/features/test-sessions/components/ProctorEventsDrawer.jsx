import { useCallback, useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/common/utils/cn.js'
import { useProctorEvents } from '../hooks/useProctorEvents.js'
import {
  getProctorEventLabel,
  getProctorEventSeverity,
} from '../constants/testSessionsData.js'
import IngestProctorEventForm from './IngestProctorEventForm.jsx'
import { ActivityIcon, CloseIcon } from './icons.jsx'

const SEVERITY_STYLES = {
  info: {
    dot: 'bg-[#14B8A6]',
    badge: 'bg-[#ECFDF5] text-[#047857]',
    line: 'bg-[#E2E8F0]',
  },
  warning: {
    dot: 'bg-[#F59E0B]',
    badge: 'bg-[#FFFBEB] text-[#B45309]',
    line: 'bg-[#FDE68A]',
  },
  high: {
    dot: 'bg-[#EF4444]',
    badge: 'bg-[#FFF1F2] text-[#BE123C]',
    line: 'bg-[#FECDD3]',
  },
}

function TimelineEvent({ event, isLast }) {
  const severity = event.severity || getProctorEventSeverity(event.type)
  const styles = SEVERITY_STYLES[severity] ?? SEVERITY_STYLES.info

  return (
    <li className="relative flex gap-2 pb-2">
      {!isLast ? (
        <span
          className={cn('absolute start-[7px] top-3 h-[calc(100%-4px)] w-px', styles.line)}
          aria-hidden="true"
        />
      ) : null}

      <span
        className={cn(
          'relative z-[1] mt-1 size-2 shrink-0 rounded-full ring-4 ring-white',
          styles.dot,
        )}
        aria-hidden="true"
      />

      <div className="min-w-0 flex-1 rounded-xl border border-[#E2E8F0] bg-white p-2">
        <div className="flex flex-wrap items-center justify-between gap-1">
          <span
            className={cn(
              'inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium leading-4',
              styles.badge,
            )}
          >
            {getProctorEventLabel(event.type)}
          </span>
          <time className="text-[10px] font-medium leading-4 text-[#94A3B8]" dir="ltr">
            {event.time}
          </time>
        </div>
        {event.description && event.description.toLowerCase() !== event.type ? (
          <p className="mt-1 text-[12px] leading-5 text-[#334155]">{event.description}</p>
        ) : null}
      </div>
    </li>
  )
}

export default function ProctorEventsDrawer({
  isOpen,
  onClose,
  session,
  canIngest = false,
}) {
  const titleId = useId()
  const [shouldRender, setShouldRender] = useState(isOpen)
  const [isClosing, setIsClosing] = useState(false)

  const { events, isLoading, isSubmitting, error, refetch, ingestEvent } = useProctorEvents(
    session?.id,
    {
      enabled: isOpen && Boolean(session?.id),
    },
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
    <div className="fixed inset-0 z-[60]">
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
          'absolute inset-y-0 end-0 flex w-full max-w-[440px] flex-col border-s border-[#E2E8F0] bg-white shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] transition-transform duration-200 ease-out',
          isClosing ? 'translate-x-full' : 'translate-x-0',
        )}
      >
        <div className="flex items-start justify-between gap-2 border-b border-[#E2E8F0] px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="flex size-4 shrink-0 items-center justify-center rounded-lg bg-[rgba(20,184,166,0.1)] text-[#14B8A6]">
              <ActivityIcon className="scale-90 text-[#14B8A6]" />
            </span>
            <div className="flex min-w-0 flex-col items-start">
              <h2 id={titleId} className="text-[15px] font-bold leading-5 text-[#0A192F]">
                أحداث المراقبة
              </h2>
              <p className="text-[12px] leading-4 text-[#64748B]">
                {session.userName} — {isLoading ? '...' : `${events.length} حدث`}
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

        <div className="flex flex-1 flex-col overflow-y-auto p-3">
          {error ? (
            <p className="mb-2 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-2 py-2 text-[12px] text-[#B91C1C]">
              {error}
            </p>
          ) : null}

          {isLoading ? (
            <p className="rounded-xl border border-dashed border-[#E2E8F0] px-2 py-4 text-center text-[12px] leading-4 text-[#94A3B8]">
              جاري تحميل الأحداث...
            </p>
          ) : events.length === 0 ? (
            <p className="rounded-xl border border-dashed border-[#E2E8F0] px-2 py-4 text-center text-[12px] leading-4 text-[#94A3B8]">
              لا توجد أحداث مسجّلة لهذه الجلسة
            </p>
          ) : (
            <ol className="flex flex-col">
              {events.map((event, index) => (
                <TimelineEvent
                  key={event.id}
                  event={event}
                  isLast={index === events.length - 1}
                />
              ))}
            </ol>
          )}
        </div>

        {canIngest ? (
          <IngestProctorEventForm
            sessionId={session.id}
            onSubmit={ingestEvent}
            isSubmitting={isSubmitting}
          />
        ) : null}
      </aside>
    </div>,
    document.body,
  )
}
