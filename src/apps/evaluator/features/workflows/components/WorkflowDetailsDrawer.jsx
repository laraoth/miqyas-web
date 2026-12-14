import { useCallback, useEffect, useId, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/common/utils/cn.js'
import { enrichWorkflow, getWorkflowTypeLabel } from '../constants/workflowsData.js'
import ApprovalTimeline from './ApprovalTimeline.jsx'
import { CloseIcon, WorkflowIcon } from './icons.jsx'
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

export default function WorkflowDetailsDrawer({ isOpen, onClose, workflow }) {
  const titleId = useId()
  const [shouldRender, setShouldRender] = useState(isOpen)
  const [isClosing, setIsClosing] = useState(false)

  const enriched = useMemo(
    () => (workflow ? enrichWorkflow(workflow) : null),
    [workflow],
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

  if (!shouldRender || !enriched) return null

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
          'absolute inset-y-0 end-0 flex w-full max-w-[500px] flex-col border-s border-[#E2E8F0] bg-white shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] transition-transform duration-200 ease-out',
          isClosing ? 'translate-x-full' : 'translate-x-0',
        )}
      >
        <div className="flex items-start justify-between gap-2 border-b border-[#E2E8F0] px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="flex size-4 shrink-0 items-center justify-center rounded-lg bg-[rgba(20,184,166,0.1)] text-[#14B8A6]">
              <WorkflowIcon className="scale-90 text-[#14B8A6]" />
            </span>
            <div className="flex min-w-0 flex-col items-start">
              <h2 id={titleId} className="text-[15px] font-bold leading-5 text-[#0A192F]">
                تفاصيل الطلب
              </h2>
              <p className="text-[12px] leading-4 text-[#64748B]">{enriched.workflowId}</p>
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
          <SectionCard title="المعلومات العامة">
            <DetailRow label="Workflow ID">
              <span className="text-[12px] font-bold leading-4 text-[#14B8A6]">
                {enriched.workflowId}
              </span>
            </DetailRow>
            <DetailRow label="النوع">
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {getWorkflowTypeLabel(enriched.type)}
              </span>
            </DetailRow>
            <div>
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">الوصف</span>
              <p className="mt-0.5 text-[12px] leading-5 text-[#334155]">{enriched.description}</p>
            </div>
          </SectionCard>

          <SectionCard title="معلومات المنشئ">
            <DetailRow label="المنشئ">
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {enriched.creatorName}
              </span>
            </DetailRow>
            <DetailRow label="تاريخ الإنشاء">
              <span className="text-[12px] leading-4 text-[#334155]">{enriched.createdAt}</span>
            </DetailRow>
          </SectionCard>

          <section className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-white p-2">
            <h3 className="text-[12px] font-semibold leading-4 text-[#0A192F]">الحالة الحالية</h3>
            <WorkflowStatusBadge status={enriched.status} />
          </section>

          <SectionCard title="العنصر المرتبط">
            <div className="rounded-lg border border-[#E2E8F0] bg-white px-2 py-1.5">
              <p className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {enriched.relatedEntity.label}
              </p>
              <p className="text-[10px] leading-4 text-[#94A3B8]">
                {getWorkflowTypeLabel(enriched.relatedEntity.type)}
              </p>
            </div>
          </SectionCard>

          <section>
            <h3 className="mb-1.5 text-[13px] font-semibold leading-5 text-[#0A192F]">
              خط زمني الاعتماد
            </h3>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-2">
              <ApprovalTimeline steps={enriched.timeline} />
            </div>
          </section>
        </div>
      </aside>
    </div>,
    document.body,
  )
}
