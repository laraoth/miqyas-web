import { useCallback, useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/common/utils/cn.js'
import {
  getCategoryName,
  getCompetencyName,
  getQuestionTypeLabel,
} from '../constants/questionBankData.js'
import DifficultyBadge from './DifficultyBadge.jsx'
import { CloseIcon, QuestionBankIcon } from './icons.jsx'
import QuestionStatusBadge from './QuestionStatusBadge.jsx'
import QuestionTypeBadge from './QuestionTypeBadge.jsx'

function DetailRow({ label, children }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[11px] font-medium leading-4 text-[#64748B]">{label}</span>
      <div className="text-end">{children}</div>
    </div>
  )
}

export default function QuestionDetailsDrawer({ isOpen, onClose, question }) {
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

  if (!shouldRender || !question) return null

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
              <QuestionBankIcon className="scale-90 text-[#14B8A6]" />
            </span>
            <div className="flex min-w-0 flex-col items-start">
              <h2 id={titleId} className="text-[15px] font-bold leading-5 text-[#0A192F]">
                تفاصيل السؤال
              </h2>
              <p className="text-[12px] leading-4 text-[#64748B]">
                {getQuestionTypeLabel(question.type)}
              </p>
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
          <section className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
            <span className="text-[11px] font-medium leading-4 text-[#64748B]">نص السؤال</span>
            <p className="mt-0.5 text-[13px] font-semibold leading-5 text-[#0A192F]">
              {question.text}
            </p>
          </section>

          <section className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-white p-2">
            <DetailRow label="النوع">
              <QuestionTypeBadge type={question.type} />
            </DetailRow>
            <DetailRow label="الفئة">
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {getCategoryName(question.categoryId)}
              </span>
            </DetailRow>
            <DetailRow label="الكفاءة">
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {getCompetencyName(question.competencyId)}
              </span>
            </DetailRow>
            <DetailRow label="الصعوبة">
              <DifficultyBadge difficulty={question.difficulty} />
            </DetailRow>
            <DetailRow label="الحالة">
              <QuestionStatusBadge status={question.status} />
            </DetailRow>
            <DetailRow label="تاريخ الإنشاء">
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {question.createdAt}
              </span>
            </DetailRow>
          </section>

          {question.type === 'mcq' && question.mcq ? (
            <section>
              <h3 className="mb-1 text-[13px] font-semibold leading-5 text-[#0A192F]">
                خيارات الإجابة
              </h3>
              <ul className="flex flex-col gap-1">
                {Object.entries(question.mcq.options).map(([key, value]) => {
                  const isCorrect = question.mcq.correctAnswer === key

                  return (
                    <li
                      key={key}
                      className={cn(
                        'rounded-lg border px-2 py-1.5 text-[12px] leading-5',
                        isCorrect
                          ? 'border-[#14B8A6] bg-[#F0FDFA] text-[#0F766E]'
                          : 'border-[#E2E8F0] bg-white text-[#334155]',
                      )}
                    >
                      <span className="font-bold">{key}.</span> {value}
                      {isCorrect ? (
                        <span className="ms-1 text-[10px] font-semibold text-[#14B8A6]">
                          (الإجابة الصحيحة)
                        </span>
                      ) : null}
                    </li>
                  )
                })}
              </ul>
            </section>
          ) : null}

          {question.type === 'true_false' && question.trueFalse ? (
            <section className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">
                الإجابة الصحيحة
              </span>
              <p className="mt-0.5 text-[13px] font-semibold leading-5 text-[#0A192F]">
                {question.trueFalse.correctValue ? 'صح' : 'خطأ'}
              </p>
            </section>
          ) : null}

          {question.type === 'essay' && question.essay ? (
            <section className="flex flex-col gap-2">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
                <span className="text-[11px] font-medium leading-4 text-[#64748B]">
                  نموذج الإجابة
                </span>
                <p className="mt-0.5 text-[12px] leading-5 text-[#334155]">
                  {question.essay.modelAnswer}
                </p>
              </div>
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
                <span className="text-[11px] font-medium leading-4 text-[#64748B]">
                  ملاحظات التقييم
                </span>
                <p className="mt-0.5 text-[12px] leading-5 text-[#334155]">
                  {question.essay.evaluationNotes}
                </p>
              </div>
            </section>
          ) : null}
        </div>
      </aside>
    </div>,
    document.body,
  )
}
