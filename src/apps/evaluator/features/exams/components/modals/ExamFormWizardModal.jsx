import { useEffect, useId, useMemo, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import {
  getCompetencyName,
  getQuestionTypeLabel,
  QUESTIONS_DATA,
} from '../../../question-bank/constants/questionBankData.js'
import {
  deriveCompetencyIds,
  EMPTY_WIZARD_FORM,
  EXAM_PUBLISH_STATUS_OPTIONS,
  getWizardFormFromExam,
  WIZARD_STEPS,
} from '../../constants/examsData.js'
import {
  FieldLabel,
  MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  TextAreaField,
  TextField,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../../../tenant-admin/features/users/components/modals/modalShared.jsx'
import { ClockIcon, ExamIcon } from '../icons.jsx'
import ExamWizardStepIndicator from './ExamWizardStepIndicator.jsx'

export default function ExamFormWizardModal({
  isOpen,
  onClose,
  onSubmit,
  exam = null,
  mode = 'create',
}) {
  const formId = useId()
  const isEdit = mode === 'edit'
  const [currentStep, setCurrentStep] = useState(1)
  const [form, setForm] = useState(EMPTY_WIZARD_FORM)
  const [questionSearch, setQuestionSearch] = useState('')

  useEffect(() => {
    if (isOpen) {
      setForm(getWizardFormFromExam(exam))
      setCurrentStep(1)
      setQuestionSearch('')
    }
  }, [isOpen, exam])

  const competencyIds = useMemo(
    () => deriveCompetencyIds(form.questionIds, QUESTIONS_DATA),
    [form.questionIds],
  )

  const filteredQuestions = useMemo(() => {
    const query = questionSearch.trim().toLowerCase()
    if (!query) return QUESTIONS_DATA

    return QUESTIONS_DATA.filter(
      (question) =>
        question.text.toLowerCase().includes(query) ||
        getCompetencyName(question.competencyId).toLowerCase().includes(query),
    )
  }, [questionSearch])

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const toggleQuestion = (questionId) => {
    setForm((current) => ({
      ...current,
      questionIds: current.questionIds.includes(questionId)
        ? current.questionIds.filter((id) => id !== questionId)
        : [...current.questionIds, questionId],
    }))
  }

  const handleClose = () => {
    onClose()
  }

  const validateStep = () => {
    if (currentStep === 1) {
      return form.name.trim() && form.description.trim() && form.duration && form.passingScore
    }

    if (currentStep === 2) {
      return form.questionIds.length > 0
    }

    return true
  }

  const handleNext = () => {
    if (!validateStep()) return
    setCurrentStep((step) => Math.min(step + 1, WIZARD_STEPS.length))
  }

  const handleBack = () => {
    setCurrentStep((step) => Math.max(step - 1, 1))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validateStep()) return
    onSubmit?.(exam, form)
    handleClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      showCloseButton={false}
      size="lg"
      className={cn(MODAL_CLASS_NAME, 'max-w-[680px]')}
      contentClassName="!flex-none overflow-visible p-0"
    >
      <div dir="rtl" className="flex flex-col">
        <ModalHeader
          icon={ExamIcon}
          title={isEdit ? 'تعديل الاختبار' : 'إنشاء اختبار جديد'}
          description={`الخطوة ${currentStep} من ${WIZARD_STEPS.length}`}
          onClose={handleClose}
        />

        <div className="border-b border-[#E2E8F0] px-2.5 py-1.5">
          <ExamWizardStepIndicator currentStep={currentStep} />
        </div>

        <form id={formId} onSubmit={handleSubmit} className="flex max-h-[65vh] flex-col">
          <div className="flex-1 overflow-y-auto px-2.5 py-2">
            {currentStep === 1 ? (
              <div className="flex flex-col gap-1.5">
                <div>
                  <FieldLabel htmlFor={`${formId}-name`} required>
                    اسم الاختبار
                  </FieldLabel>
                  <TextField
                    id={`${formId}-name`}
                    icon={ExamIcon}
                    value={form.name}
                    onChange={updateField('name')}
                    placeholder="مثال: تقييم المخاطر التشغيلية"
                    required
                  />
                </div>

                <div>
                  <FieldLabel htmlFor={`${formId}-description`} required>
                    الوصف
                  </FieldLabel>
                  <TextAreaField
                    id={`${formId}-description`}
                    value={form.description}
                    onChange={updateField('description')}
                    placeholder="وصف مختصر لأهداف الاختبار ونطاقه..."
                    rows={3}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  <div>
                    <FieldLabel htmlFor={`${formId}-duration`} required>
                      مدة الاختبار (دقيقة)
                    </FieldLabel>
                    <TextField
                      id={`${formId}-duration`}
                      icon={ClockIcon}
                      type="number"
                      min="5"
                      max="300"
                      value={form.duration}
                      onChange={updateField('duration')}
                      required
                    />
                  </div>

                  <div>
                    <FieldLabel htmlFor={`${formId}-passing`} required>
                      درجة النجاح (%)
                    </FieldLabel>
                    <TextField
                      id={`${formId}-passing`}
                      type="number"
                      min="1"
                      max="100"
                      value={form.passingScore}
                      onChange={updateField('passingScore')}
                      required
                    />
                  </div>
                </div>
              </div>
            ) : null}

            {currentStep === 2 ? (
              <div className="flex flex-col gap-1.5">
                <input
                  type="search"
                  value={questionSearch}
                  onChange={(event) => setQuestionSearch(event.target.value)}
                  placeholder="بحث في الأسئلة..."
                  className={cn(
                    'h-4 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2',
                    'text-[12px] leading-4 text-[#0A192F] placeholder:text-[#9CA3AF]',
                    'focus:border-[#14B8A6] focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20',
                  )}
                  dir="rtl"
                />

                <p className="text-[11px] leading-4 text-[#64748B]">
                  تم اختيار {form.questionIds.length} سؤال
                </p>

                <div className="overflow-hidden rounded-xl border border-[#E2E8F0]">
                  <div className="max-h-[280px] overflow-y-auto">
                    <table className="w-full border-collapse">
                      <thead className="sticky top-0 bg-[#F8FAFC]">
                        <tr>
                          <th className="w-8 px-2 py-1.5" scope="col" />
                          <th className="px-2 py-1.5 text-start text-[10px] font-semibold text-[#64748B]">
                            نص السؤال
                          </th>
                          <th className="px-2 py-1.5 text-start text-[10px] font-semibold text-[#64748B]">
                            الكفاءة
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredQuestions.map((question) => {
                          const isSelected = form.questionIds.includes(question.id)

                          return (
                            <tr
                              key={question.id}
                              className={cn(
                                'border-t border-[#E2E8F0] cursor-pointer transition-colors',
                                isSelected ? 'bg-[#F0FDFA]' : 'hover:bg-[#F8FAFC]',
                              )}
                              onClick={() => toggleQuestion(question.id)}
                            >
                              <td className="px-2 py-1.5 text-center">
                                <input
                                  type="checkbox"
                                  checked={isSelected}
                                  onChange={() => toggleQuestion(question.id)}
                                  onClick={(event) => event.stopPropagation()}
                                  className="size-3 accent-[#14B8A6]"
                                  aria-label={`اختيار سؤال ${question.id}`}
                                />
                              </td>
                              <td className="max-w-[240px] px-2 py-1.5">
                                <p className="line-clamp-2 text-[11px] font-medium leading-4 text-[#0A192F]">
                                  {question.text}
                                </p>
                                <p className="text-[9px] leading-3.5 text-[#94A3B8]">
                                  {getQuestionTypeLabel(question.type)}
                                </p>
                              </td>
                              <td className="px-2 py-1.5 text-[10px] leading-4 text-[#64748B]">
                                {getCompetencyName(question.competencyId)}
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : null}

            {currentStep === 3 ? (
              <div className="flex flex-col gap-2">
                <p className="text-[12px] leading-5 text-[#64748B]">
                  الكفاءات المرتبطة تلقائياً بناءً على الأسئلة المختارة ({competencyIds.length})
                </p>

                {competencyIds.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-[#E2E8F0] px-2 py-4 text-center text-[12px] text-[#94A3B8]">
                    لم يتم اختيار أسئلة بعد
                  </p>
                ) : (
                  <ul className="flex flex-col gap-1">
                    {competencyIds.map((competencyId) => {
                      const questionCount = QUESTIONS_DATA.filter(
                        (question) =>
                          form.questionIds.includes(question.id) &&
                          question.competencyId === competencyId,
                      ).length

                      return (
                        <li
                          key={competencyId}
                          className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1.5"
                        >
                          <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                            {getCompetencyName(competencyId)}
                          </span>
                          <span className="text-[10px] leading-4 text-[#64748B]">
                            {questionCount} سؤال
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            ) : null}

            {currentStep === 4 ? (
              <div className="flex flex-col gap-2">
                <p className="text-[12px] leading-5 text-[#64748B]">
                  اختر حالة الاختبار عند الحفظ
                </p>

                <div className="flex flex-col gap-1">
                  {EXAM_PUBLISH_STATUS_OPTIONS.map((option) => (
                    <label
                      key={option.value}
                      className={cn(
                        'flex cursor-pointer items-center gap-2 rounded-xl border px-2 py-2 transition-colors',
                        form.status === option.value
                          ? 'border-[#14B8A6] bg-[#F0FDFA]'
                          : 'border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]',
                      )}
                    >
                      <input
                        type="radio"
                        name={`${formId}-status`}
                        value={option.value}
                        checked={form.status === option.value}
                        onChange={updateField('status')}
                        className="accent-[#14B8A6]"
                      />
                      <span className="text-[13px] font-medium leading-5 text-[#0A192F]">
                        {option.label}
                      </span>
                    </label>
                  ))}
                </div>

                <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
                  <p className="text-[11px] font-semibold leading-4 text-[#0A192F]">ملخص الاختبار</p>
                  <ul className="mt-1 flex flex-col gap-0.5 text-[11px] leading-4 text-[#64748B]">
                    <li>الاسم: {form.name || '—'}</li>
                    <li>عدد الأسئلة: {form.questionIds.length}</li>
                    <li>عدد الكفاءات: {competencyIds.length}</li>
                    <li>المدة: {form.duration} دقيقة</li>
                    <li>درجة النجاح: {form.passingScore}%</li>
                  </ul>
                </div>
              </div>
            ) : null}
          </div>

          <ModalFooter>
            {currentStep < WIZARD_STEPS.length ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={!validateStep()}
                className={cn(
                  primaryButtonClassName,
                  !validateStep() && 'cursor-not-allowed opacity-50',
                )}
              >
                التالي
              </button>
            ) : (
              <button type="submit" className={primaryButtonClassName}>
                {isEdit ? 'حفظ التعديلات' : 'إنشاء الاختبار'}
              </button>
            )}

            {currentStep > 1 ? (
              <button type="button" onClick={handleBack} className={secondaryButtonClassName}>
                السابق
              </button>
            ) : null}

            <button type="button" onClick={handleClose} className={secondaryButtonClassName}>
              إلغاء
            </button>
          </ModalFooter>
        </form>
      </div>
    </Modal>
  )
}
