import { useCallback, useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/common/utils/cn.js'
import {
  EMPTY_GRADING_FORM,
  RUBRIC_OPTIONS,
} from '../constants/manualGradingData.js'
import {
  FieldLabel,
  SelectField,
  TextAreaField,
  TextField,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../../tenant-admin/features/users/components/modals/modalShared.jsx'
import { CloseIcon, GradingIcon, SessionIcon, UserIcon } from './icons.jsx'

function InfoRow({ label, value, icon: Icon }) {
  return (
    <div className="flex items-center gap-2">
      {Icon ? (
        <span className="flex size-3.5 shrink-0 items-center justify-center rounded-md bg-white text-[#94A3B8]">
          <Icon className="scale-90" />
        </span>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-[10px] leading-4 text-[#94A3B8]">{label}</span>
        <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">{value}</span>
      </div>
    </div>
  )
}

export default function GradingDrawer({
  isOpen,
  onClose,
  evaluation,
  onSave,
  isSubmitting = false,
}) {
  const titleId = useId()
  const formId = useId()
  const [shouldRender, setShouldRender] = useState(isOpen)
  const [isClosing, setIsClosing] = useState(false)
  const [form, setForm] = useState(EMPTY_GRADING_FORM)

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true)
      setIsClosing(false)
      setForm(EMPTY_GRADING_FORM)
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
    if (isSubmitting) return
    onClose?.()
  }, [isSubmitting, onClose])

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

  const maxScore = Number(evaluation?.maxScore ?? 1)
  const scoreValue = form.score === '' ? NaN : Number(form.score)
  const hasScore = form.score !== '' && Number.isFinite(scoreValue)
  const scoreTooHigh = hasScore && scoreValue > maxScore
  const scoreTooLow = hasScore && scoreValue < 0
  const isValid = hasScore && !scoreTooHigh && !scoreTooLow

  const scoreHint = !hasScore
    ? `أدخلي درجة بين 0 و ${maxScore} حتى ينفع الحفظ.`
    : scoreTooHigh
      ? `الدرجة ${scoreValue} أكبر من القصوى (${maxScore}).`
      : scoreTooLow
        ? 'الدرجة ما بتنفع تكون سالبة.'
        : ''

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!isValid || !evaluation || isSubmitting) return
    try {
      await onSave?.(evaluation, form)
    } catch {
      // Parent surfaces error.
    }
  }

  if (!shouldRender || !evaluation) return null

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
          'absolute inset-y-0 end-0 flex w-full max-w-[580px] flex-col border-s border-[#E2E8F0] bg-white shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] transition-transform duration-200 ease-out',
          isClosing ? 'translate-x-full' : 'translate-x-0',
        )}
      >
        <div className="flex items-start justify-between gap-2 border-b border-[#E2E8F0] px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="flex size-4 shrink-0 items-center justify-center rounded-lg bg-[rgba(20,184,166,0.1)] text-[#14B8A6]">
              <GradingIcon className="scale-90 text-[#14B8A6]" />
            </span>
            <div className="flex min-w-0 flex-col items-start">
              <h2 id={titleId} className="text-[15px] font-bold leading-5 text-[#0A192F]">
                تصحيح الإجابة
              </h2>
              <p className="text-[12px] leading-4 text-[#64748B]">{evaluation.candidateName}</p>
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

        <form
          id={formId}
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex flex-1 flex-col gap-2 overflow-y-auto p-3">
            <section className="grid grid-cols-1 gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2 sm:grid-cols-3">
              <InfoRow label="الاسم" value={evaluation.candidateName} icon={UserIcon} />
              <InfoRow label="رقم الجلسة" value={evaluation.sessionNumber} icon={SessionIcon} />
              <InfoRow label="اسم الاختبار" value={evaluation.examName} icon={GradingIcon} />
            </section>

            <section>
              <h3 className="mb-1 text-[13px] font-semibold leading-5 text-[#0A192F]">السؤال</h3>
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-2.5 shadow-[0px_1px_2px_rgba(0,0,0,0.04)]">
                <p className="text-[13px] font-medium leading-6 text-[#0A192F]">
                  {evaluation.questionText}
                </p>
                <p className="mt-1 text-[10px] leading-4 text-[#94A3B8]">
                  الدرجة القصوى: {evaluation.maxScore} نقاط
                </p>
                {evaluation.acceptedAnswers?.length ? (
                  <p className="mt-1 text-[11px] leading-4 text-[#0D9488]">
                    إجابات مقبولة للمرجع: {evaluation.acceptedAnswers.join(' / ')}
                  </p>
                ) : null}
              </div>
            </section>

            <section>
              <h3 className="mb-1 text-[13px] font-semibold leading-5 text-[#0A192F]">
                إجابة المتقدم
              </h3>
              <div className="max-h-[140px] overflow-y-auto rounded-xl border border-[#E2E8F0] bg-[#FAFAFA] p-3 shadow-inner">
                {evaluation.hasCandidateAnswer ? (
                  <p className="whitespace-pre-wrap text-[13px] leading-6 text-[#334155]">
                    {evaluation.answerText}
                  </p>
                ) : (
                  <p className="text-[13px] leading-6 text-[#64748B]">
                    الـ API ما بيرجع نص إجابة المتقدم بهالطلب. صحّحي بالمقارنة مع
                    الإجابات المقبولة فوق.
                  </p>
                )}
              </div>
            </section>

            <section className="rounded-xl border border-[#14B8A6]/20 bg-[#F0FDFA] p-2.5">
              <h3 className="mb-1.5 text-[13px] font-semibold leading-5 text-[#0A192F]">
                نموذج التقييم
              </h3>

              <div className="flex flex-col gap-1.5">
                <div>
                  <FieldLabel htmlFor={`${formId}-score`} required>
                    الدرجة الممنوحة (من {maxScore})
                  </FieldLabel>
                  <TextField
                    id={`${formId}-score`}
                    type="number"
                    min="0"
                    max={maxScore}
                    step="0.5"
                    value={form.score}
                    onChange={updateField('score')}
                    placeholder={`0 — ${maxScore}`}
                    required
                  />
                  {scoreHint ? (
                    <p className="mt-1 text-[11px] leading-4 text-[#B91C1C]">{scoreHint}</p>
                  ) : (
                    <p className="mt-1 text-[11px] leading-4 text-[#0D9488]">
                      الدرجة جاهزة للحفظ.
                    </p>
                  )}
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {[0, maxScore / 2, maxScore]
                      .filter((value, index, list) => list.indexOf(value) === index)
                      .map((value) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() =>
                            setForm((current) => ({ ...current, score: String(value) }))
                          }
                          className="rounded-lg border border-[#99F6E4] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#0F766E] hover:bg-[#CCFBF1]"
                        >
                          {value}
                        </button>
                      ))}
                  </div>
                </div>

                <div>
                  <FieldLabel htmlFor={`${formId}-rubric`}>
                    معيار التقييم (Rubric) — اختياري
                  </FieldLabel>
                  <SelectField
                    id={`${formId}-rubric`}
                    value={form.rubric}
                    onChange={updateField('rubric')}
                  >
                    <option value="">اختر معيار التقييم...</option>
                    {RUBRIC_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </SelectField>
                </div>

                <div>
                  <FieldLabel htmlFor={`${formId}-comments`}>
                    تعليقات المقيّم (اختياري)
                  </FieldLabel>
                  <TextAreaField
                    id={`${formId}-comments`}
                    value={form.comments}
                    onChange={updateField('comments')}
                    placeholder="أدخل ملاحظاتك على الإجابة ومبررات الدرجة..."
                    rows={4}
                  />
                </div>
              </div>
            </section>
          </div>

          <div className="flex items-center justify-end gap-1.5 border-t border-[#E2E8F0] bg-white px-3 py-2">
            <button
              type="submit"
              disabled={!isValid || isSubmitting}
              className={cn(
                primaryButtonClassName,
                (!isValid || isSubmitting) && 'cursor-not-allowed opacity-50',
              )}
            >
              {isSubmitting ? 'جاري الحفظ...' : 'حفظ التقييم'}
            </button>
            <button
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              className={secondaryButtonClassName}
            >
              إلغاء
            </button>
          </div>
        </form>
      </aside>
    </div>,
    document.body,
  )
}
