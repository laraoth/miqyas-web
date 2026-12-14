import { useCallback, useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/common/utils/cn.js'
import {
  formatPenalties,
  formatScore,
  formatScoreDetail,
} from '../constants/resultPublicationData.js'
import { CloseIcon, PublishIcon } from './icons.jsx'
import PublicationStatusBadge from './PublicationStatusBadge.jsx'
import WorkflowStatusBadge from './WorkflowStatusBadge.jsx'

function DetailRow({ label, children }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[11px] font-medium leading-4 text-[#64748B]">{label}</span>
      <div className="text-end">{children}</div>
    </div>
  )
}

function SectionCard({ title, children }) {
  return (
    <section className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
      <h3 className="text-[12px] font-semibold leading-4 text-[#0A192F]">{title}</h3>
      {children}
    </section>
  )
}

export default function PublicationDetailsDrawer({ isOpen, onClose, session }) {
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
          'absolute inset-y-0 end-0 flex w-full max-w-[480px] flex-col border-s border-[#E2E8F0] bg-white shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] transition-transform duration-200 ease-out',
          isClosing ? 'translate-x-full' : 'translate-x-0',
        )}
      >
        <div className="flex items-start justify-between gap-2 border-b border-[#E2E8F0] px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="flex size-4 shrink-0 items-center justify-center rounded-lg bg-[rgba(20,184,166,0.1)] text-[#14B8A6]">
              <PublishIcon className="scale-90 text-[#14B8A6]" />
            </span>
            <div className="flex min-w-0 flex-col items-start">
              <h2 id={titleId} className="text-[15px] font-bold leading-5 text-[#0A192F]">
                تفاصيل الجلسة
              </h2>
              <p className="text-[12px] leading-4 text-[#64748B]">{session.candidateName}</p>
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
          <SectionCard title="معلومات المرشح">
            <DetailRow label="الاسم">
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {session.candidateName}
              </span>
            </DetailRow>
            <DetailRow label="رقم الجلسة">
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {session.sessionNumber}
              </span>
            </DetailRow>
          </SectionCard>

          <SectionCard title="معلومات الاختبار">
            <DetailRow label="اسم الاختبار">
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {session.examName}
              </span>
            </DetailRow>
            <DetailRow label="تاريخ التقديم">
              <span className="text-[12px] leading-4 text-[#334155]">{session.submittedAt}</span>
            </DetailRow>
          </SectionCard>

          <SectionCard title="ملخص التقييم">
            <DetailRow label="الدرجة النهائية">
              <span className="text-[13px] font-bold leading-5 text-[#0A192F]">
                {formatScoreDetail(session.finalScore, session.maxScore)}
              </span>
            </DetailRow>
            <DetailRow label="العقوبات">
              <span className="text-[12px] leading-4 text-[#334155]">
                {formatPenalties(session.penalties)}
              </span>
            </DetailRow>
            <DetailRow label="الدرجة بعد العقوبات">
              <span className="text-[13px] font-bold leading-5 text-[#047857]">
                {formatScoreDetail(session.scoreAfterPenalties, session.maxScore)}
              </span>
            </DetailRow>
          </SectionCard>

          <section className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-white p-2">
            <DetailRow label="حالة Workflow">
              <WorkflowStatusBadge status={session.workflowStatus} />
            </DetailRow>
            <DetailRow label="حالة النشر">
              <PublicationStatusBadge status={session.publicationStatus} />
            </DetailRow>
          </section>
        </div>
      </aside>
    </div>,
    document.body,
  )
}
