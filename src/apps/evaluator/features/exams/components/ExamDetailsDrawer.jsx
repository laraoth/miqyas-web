import { useCallback, useEffect, useId, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/common/utils/cn.js'
import { getQuestionTypeLabel } from '../../question-bank/constants/questionBankData.js'
import {
  deriveCompetencyIds,
  formatDuration,
  getCompetencyName,
  getQuestionsByIds,
} from '../constants/examsData.js'
import ExamStatusBadge from './ExamStatusBadge.jsx'
import { CloseIcon, ExamIcon } from './icons.jsx'

function DetailRow({ label, children }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[11px] font-medium leading-4 text-[#64748B]">{label}</span>
      <div className="text-end">{children}</div>
    </div>
  )
}

export default function ExamDetailsDrawer({ isOpen, onClose, exam, questions }) {
  const titleId = useId()
  const [shouldRender, setShouldRender] = useState(isOpen)
  const [isClosing, setIsClosing] = useState(false)

  const relatedQuestions = useMemo(
    () => (exam ? getQuestionsByIds(exam.questionIds, questions) : []),
    [exam, questions],
  )

  const relatedCompetencyIds = useMemo(
    () => (exam ? deriveCompetencyIds(exam.questionIds, questions) : []),
    [exam, questions],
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

  if (!shouldRender || !exam) return null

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
          'absolute inset-y-0 end-0 flex w-full max-w-[460px] flex-col border-s border-[#E2E8F0] bg-white shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] transition-transform duration-200 ease-out',
          isClosing ? 'translate-x-full' : 'translate-x-0',
        )}
      >
        <div className="flex items-start justify-between gap-2 border-b border-[#E2E8F0] px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="flex size-4 shrink-0 items-center justify-center rounded-lg bg-[rgba(20,184,166,0.1)] text-[#14B8A6]">
              <ExamIcon className="scale-90 text-[#14B8A6]" />
            </span>
            <div className="flex min-w-0 flex-col items-start">
              <h2 id={titleId} className="text-[15px] font-bold leading-5 text-[#0A192F]">
                {exam.name}
              </h2>
              <p className="text-[12px] leading-4 text-[#64748B]">تفاصيل الاختبار</p>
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
            <div>
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">الوصف</span>
              <p className="mt-0.5 text-[12px] leading-5 text-[#334155]">{exam.description}</p>
            </div>
            <DetailRow label="الحالة">
              <ExamStatusBadge status={exam.status} />
            </DetailRow>
            <DetailRow label="مدة الاختبار">
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {formatDuration(exam.duration)}
              </span>
            </DetailRow>
            <DetailRow label="درجة النجاح">
              <span className="text-[13px] font-bold leading-5 text-[#0A192F]">
                {exam.passingScore}%
              </span>
            </DetailRow>
          </section>

          <section className="grid grid-cols-2 gap-1.5">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-2 text-center">
              <p className="text-[10px] leading-4 text-[#64748B]">عدد الأسئلة</p>
              <p className="text-lg font-bold leading-6 text-[#0A192F]">{exam.questionIds.length}</p>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-2 text-center">
              <p className="text-[10px] leading-4 text-[#64748B]">عدد الكفاءات</p>
              <p className="text-lg font-bold leading-6 text-[#0A192F]">
                {relatedCompetencyIds.length}
              </p>
            </div>
          </section>

          <section>
            <h3 className="mb-1 text-[13px] font-semibold leading-5 text-[#0A192F]">
              الأسئلة المرتبطة ({relatedQuestions.length})
            </h3>
            {relatedQuestions.length === 0 ? (
              <p className="rounded-lg border border-dashed border-[#E2E8F0] px-2 py-3 text-center text-[12px] leading-4 text-[#94A3B8]">
                لا توجد أسئلة مرتبطة
              </p>
            ) : (
              <ul className="flex flex-col gap-1">
                {relatedQuestions.map((question) => (
                  <li
                    key={question.id}
                    className="rounded-lg border border-[#E2E8F0] bg-white px-2 py-1.5"
                  >
                    <p className="line-clamp-2 text-[12px] font-semibold leading-4 text-[#0A192F]">
                      {question.text}
                    </p>
                    <p className="mt-0.5 text-[10px] leading-4 text-[#94A3B8]">
                      {getQuestionTypeLabel(question.type)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <h3 className="mb-1 text-[13px] font-semibold leading-5 text-[#0A192F]">
              الكفاءات المرتبطة ({relatedCompetencyIds.length})
            </h3>
            {relatedCompetencyIds.length === 0 ? (
              <p className="rounded-lg border border-dashed border-[#E2E8F0] px-2 py-3 text-center text-[12px] leading-4 text-[#94A3B8]">
                لا توجد كفاءات مرتبطة
              </p>
            ) : (
              <ul className="flex flex-wrap gap-1">
                {relatedCompetencyIds.map((competencyId) => (
                  <li
                    key={competencyId}
                    className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1 text-[11px] font-medium leading-4 text-[#334155]"
                  >
                    {getCompetencyName(competencyId)}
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
