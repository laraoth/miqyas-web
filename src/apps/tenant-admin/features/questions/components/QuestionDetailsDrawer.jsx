import { useCallback, useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/common/utils/cn.js'
import {
  getBloomLevelLabel,
  getQuestionTypeLabel,
} from '../constants/questionConstants.js'
import DifficultyBadge from './DifficultyBadge.jsx'
import { CloseIcon, QuestionIcon } from './icons.jsx'
import QuestionTypeBadge from './QuestionTypeBadge.jsx'

function DetailRow({ label, children }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[11px] font-medium leading-4 text-[#64748B]">{label}</span>
      <div className="text-end">{children}</div>
    </div>
  )
}

export default function QuestionDetailsDrawer({
  isOpen,
  onClose,
  question,
  getCategoryName,
  getCompetencyName,
  loadQuestionCompetencies,
}) {
  const titleId = useId()
  const [shouldRender, setShouldRender] = useState(isOpen)
  const [isClosing, setIsClosing] = useState(false)
  const [linkedCompetencies, setLinkedCompetencies] = useState([])
  const [isLoadingLinks, setIsLoadingLinks] = useState(false)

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

  useEffect(() => {
    if (!isOpen || !question?.id || !loadQuestionCompetencies) {
      setLinkedCompetencies([])
      return undefined
    }

    let cancelled = false
    setIsLoadingLinks(true)

    loadQuestionCompetencies(question.id)
      .then((items) => {
        if (!cancelled) setLinkedCompetencies(items)
      })
      .catch(() => {
        if (!cancelled) setLinkedCompetencies([])
      })
      .finally(() => {
        if (!cancelled) setIsLoadingLinks(false)
      })

    return () => {
      cancelled = true
    }
  }, [isOpen, question?.id, loadQuestionCompetencies])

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
              <QuestionIcon className="scale-90 text-[#14B8A6]" />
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
              {question.questionText}
            </p>
            {question.title ? (
              <p className="mt-1 text-[11px] leading-4 text-[#64748B]">العنوان: {question.title}</p>
            ) : null}
          </section>

          <section className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-white p-2">
            <DetailRow label="النوع">
              <QuestionTypeBadge type={question.type} />
            </DetailRow>
            <DetailRow label="التصنيف">
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {getCategoryName(question.categoryId)}
              </span>
            </DetailRow>
            <DetailRow label="مستوى الصعوبة">
              <DifficultyBadge level={question.difficultyLevel} />
            </DetailRow>
            <DetailRow label="مستوى بلوم">
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {getBloomLevelLabel(question.bloomLevel)}
              </span>
            </DetailRow>
            <DetailRow label="عدد الاستخدامات">
              <span className="text-[13px] font-bold leading-5 text-[#0A192F]">
                {question.usageCount}
              </span>
            </DetailRow>
            <DetailRow label="نسخة السؤال">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]" dir="ltr">
                {question.versionId || '—'}
              </span>
            </DetailRow>
            <DetailRow label="حالة الاعتماد">
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {question.isApproved
                  ? 'معتمد'
                  : question.approvalStatus || 'غير معتمد / غير معروف'}
              </span>
            </DetailRow>
            <DetailRow label="القياس النفسي">
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {question.isCalibrated || question.hasPsychometrics
                  ? 'مفعّل (calibrated)'
                  : 'غير مفعّل — السؤال لن يُختار في الجلسات الجديدة'}
              </span>
            </DetailRow>
            <DetailRow label="تاريخ الإنشاء">
              <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                {question.createdAt}
              </span>
            </DetailRow>
          </section>

          <section className="rounded-xl border border-[#E2E8F0] bg-white p-2">
            <h3 className="mb-1 text-[13px] font-semibold leading-5 text-[#0A192F]">
              الكفاءات المربوطة
            </h3>
            {isLoadingLinks ? (
              <p className="text-[12px] text-[#94A3B8]">جاري التحميل...</p>
            ) : linkedCompetencies.length === 0 ? (
              <p className="text-[12px] text-[#94A3B8]">لا توجد كفاءات مربوطة بعد.</p>
            ) : (
              <ul className="flex flex-col gap-1">
                {linkedCompetencies.map((link) => (
                  <li
                    key={link.weightId || `${link.competencyId}-${link.weightPercentage}`}
                    className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1.5 text-[12px] text-[#334155]"
                  >
                    <span className="font-semibold text-[#0A192F]">
                      {getCompetencyName?.(link.competencyId) || link.competencyId}
                    </span>
                    <span className="ms-1 text-[#64748B]">
                      — {link.weightPercentage}%
                      {link.isPrimary ? ' (أساسية)' : ''}
                    </span>
                  </li>
                ))}
              </ul>
            )}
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

          {question.type === 'short_answer' && question.shortAnswer ? (
            <section className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
              <span className="text-[11px] font-medium leading-4 text-[#64748B]">
                الإجابات المقبولة
              </span>
              <ul className="mt-1 flex flex-col gap-0.5">
                {question.shortAnswer.acceptedAnswers.map((answer, index) => (
                  <li
                    key={`${answer}-${index}`}
                    className="text-[12px] font-semibold leading-5 text-[#0A192F]"
                  >
                    {answer}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </aside>
    </div>,
    document.body,
  )
}
