import { useCallback, useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/common/utils/cn.js'
import { getTriggerLabel, getWorkflowExecutions } from '../constants/workflowsData.js'
import WorkflowFlowSteps from './WorkflowFlowSteps.jsx'
import WorkflowStatusBadge from './WorkflowStatusBadge.jsx'
import { CloseIcon, WorkflowIcon } from './icons.jsx'

function ExecutionStatusBadge({ status }) {
  const isSuccess = status === 'success'

  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium leading-4',
        isSuccess ? 'bg-[#ECFDF5] text-[#047857]' : 'bg-[#FFF1F2] text-[#BE123C]',
      )}
    >
      {isSuccess ? 'ناجح' : 'فاشل'}
    </span>
  )
}

export default function WorkflowDetailsDrawer({ isOpen, onClose, workflow }) {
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

  if (!shouldRender || !workflow) return null

  const executions = getWorkflowExecutions(workflow.id).slice(0, 5)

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
          'absolute inset-y-0 end-0 flex w-full max-w-[440px] flex-col border-s border-[#E2E8F0] bg-white shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] transition-transform duration-200 ease-out',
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
                تفاصيل سير العمل
              </h2>
              <p className="text-[12px] leading-4 text-[#64748B]">{workflow.id}</p>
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
          <section className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
            <h3 className="text-[13px] font-semibold leading-5 text-[#0A192F]">
              معلومات عامة
            </h3>
            <p className="text-[14px] font-bold leading-5 text-[#0A192F]">{workflow.name}</p>
            <p className="text-[12px] leading-5 text-[#475569]">{workflow.description}</p>

            <div className="flex items-center justify-between gap-2 pt-0.5">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">الحالة</span>
              <WorkflowStatusBadge status={workflow.status} />
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">
                تاريخ الإنشاء
              </span>
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {workflow.createdAt}
              </span>
            </div>
          </section>

          <section className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-white p-2">
            <h3 className="text-[13px] font-semibold leading-5 text-[#0A192F]">Trigger</h3>
            <p className="text-[11px] leading-4 text-[#64748B]">
              الحدث الذي يبدأ تنفيذ سير العمل
            </p>
            <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-2 text-center">
              <span className="text-[12px] font-semibold leading-4 text-[#2563EB]">
                {getTriggerLabel(workflow.trigger)}
              </span>
            </div>
          </section>

          <section className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-white p-2">
            <h3 className="text-[13px] font-semibold leading-5 text-[#0A192F]">Actions</h3>
            <p className="text-[11px] leading-4 text-[#64748B]">
              تسلسل الإجراءات المنفّذة تلقائياً
            </p>
            <WorkflowFlowSteps trigger={workflow.trigger} actions={workflow.actions} />
          </section>

          <section className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
            <h3 className="text-[13px] font-semibold leading-5 text-[#0A192F]">
              آخر عمليات التنفيذ
            </h3>
            {executions.length === 0 ? (
              <p className="text-center text-[12px] leading-4 text-[#94A3B8]">
                لا توجد عمليات تنفيذ مسجّلة
              </p>
            ) : (
              <ul className="flex flex-col gap-1">
                {executions.map((execution) => (
                  <li
                    key={execution.id}
                    className="flex items-start justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-white px-2 py-1.5"
                  >
                    <div className="min-w-0 text-start">
                      <p className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                        {execution.summary}
                      </p>
                      <p className="text-[10px] leading-4 text-[#94A3B8]">
                        {execution.date}
                      </p>
                    </div>
                    <ExecutionStatusBadge status={execution.status} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </aside>
    </div>,
    document.body,
  )
}
