import { useCallback, useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/common/utils/cn.js'
import {
  getPenaltyTypeLabel,
  getViolationTypeLabel,
} from '../constants/penaltiesData.js'
import RuleStatusBadge from './RuleStatusBadge.jsx'
import { CloseIcon, ScaleIcon } from './icons.jsx'

export default function RuleDetailsDrawer({
  isOpen,
  onClose,
  rule,
  isLoading = false,
  error = '',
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

  if (!shouldRender || !rule) return null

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
                تفاصيل القاعدة
              </h2>
              <p className="text-[12px] leading-4 text-[#64748B]">{rule.id}</p>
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
          {isLoading ? (
            <p className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-4 text-center text-sm text-[#64748B]">
              جاري تحميل التفاصيل...
            </p>
          ) : null}

          {error ? (
            <p className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
              {error}
            </p>
          ) : null}

          <section className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
            <h3 className="text-[15px] font-bold leading-5 text-[#0A192F]">{rule.name}</h3>
            <p className="text-[12px] leading-5 text-[#475569]">
              {rule.description || 'لا يوجد وصف.'}
            </p>
          </section>

          <section className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-white p-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">الحالة</span>
              <RuleStatusBadge status={rule.status} />
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">
                نوع المخالفة
              </span>
              <span className="inline-flex rounded-full bg-[#FFF1F2] px-2 py-0.5 text-[11px] font-medium leading-4 text-[#BE123C]">
                {getViolationTypeLabel(rule.violationType)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">
                نوع العقوبة
              </span>
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {getPenaltyTypeLabel(rule.penaltyType)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">
                عدد النقاط
              </span>
              <span
                className={cn(
                  'text-[13px] font-bold leading-5',
                  rule.points > 0 ? 'text-[#BE123C]' : 'text-[#64748B]',
                )}
              >
                {rule.points}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">
                تاريخ الإنشاء
              </span>
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {rule.createdAt}
              </span>
            </div>
          </section>
        </div>
      </aside>
    </div>,
    document.body,
  )
}
