import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import {
  ASSESSMENT_MODE_OPTIONS,
  EXAM_TYPE_OPTIONS,
} from '../../constants/examConstants.js'
import { getEmptyExamForm, mapExamToForm } from '../../mappers/examMapper.js'
import {
  FieldLabel,
  MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  SelectField,
  TextAreaField,
  TextField,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'
import { ExamIcon, PlusIcon } from '../icons.jsx'

function CheckboxField({ id, label, checked, onChange }) {
  return (
    <label htmlFor={id} className="flex items-center gap-1.5 text-[12px] text-[#334155]">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="size-3 rounded border-[#CBD5E1] text-[#14B8A6] focus:ring-[#14B8A6]"
      />
      <span>{label}</span>
    </label>
  )
}

export default function ExamFormModal({
  isOpen,
  onClose,
  onSubmit,
  exam = null,
  mode = 'create',
  isSubmitting = false,
}) {
  const formId = useId()
  const isEdit = mode === 'edit'
  const [form, setForm] = useState(getEmptyExamForm())

  useEffect(() => {
    if (isOpen) {
      setForm(exam ? mapExamToForm(exam) : getEmptyExamForm())
    }
  }, [isOpen, exam])

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const updateCheckbox = (field) => (value) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleClose = () => onClose()

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      await onSubmit?.(form)
      handleClose()
    } catch {
      // Parent handles error.
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      showCloseButton={false}
      size="lg"
      className={cn(MODAL_CLASS_NAME, 'max-w-[560px]')}
      contentClassName="!flex-none overflow-visible p-0"
    >
      <div dir="rtl" className="flex flex-col">
        <ModalHeader
          icon={ExamIcon}
          title={isEdit ? 'تعديل الامتحان' : 'إضافة امتحان جديد'}
          description={
            isEdit ? 'تحديث بيانات الامتحان وإعداداته.' : 'إنشاء امتحان جديد في النظام.'
          }
          onClose={handleClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex max-h-[70vh] flex-col">
          <div className="flex flex-col gap-1.5 overflow-y-auto px-2.5 py-1.5">
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <FieldLabel htmlFor={`${formId}-name`} required>
                  اسم الامتحان
                </FieldLabel>
                <TextField
                  id={`${formId}-name`}
                  value={form.name}
                  onChange={updateField('name')}
                  required
                />
              </div>

              <div>
                <FieldLabel htmlFor={`${formId}-code`} required>
                  كود الامتحان
                </FieldLabel>
                <TextField
                  id={`${formId}-code`}
                  value={form.code}
                  onChange={updateField('code')}
                  required
                />
              </div>

              <div>
                <FieldLabel htmlFor={`${formId}-type`} required>
                  نوع الامتحان
                </FieldLabel>
                <SelectField id={`${formId}-type`} value={form.type} onChange={updateField('type')}>
                  {EXAM_TYPE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </SelectField>
              </div>

              <div className="sm:col-span-2">
                <FieldLabel htmlFor={`${formId}-description`}>الوصف</FieldLabel>
                <TextAreaField
                  id={`${formId}-description`}
                  value={form.description}
                  onChange={updateField('description')}
                  rows={2}
                />
              </div>

              <div>
                <FieldLabel htmlFor={`${formId}-mode`} required>
                  نمط التقييم
                </FieldLabel>
                <SelectField
                  id={`${formId}-mode`}
                  value={form.assessmentMode}
                  onChange={updateField('assessmentMode')}
                >
                  {ASSESSMENT_MODE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </SelectField>
              </div>

              <div>
                <FieldLabel htmlFor={`${formId}-questions`} required>
                  عدد الأسئلة
                </FieldLabel>
                <TextField
                  id={`${formId}-questions`}
                  type="number"
                  min="1"
                  value={form.totalQuestions}
                  onChange={updateField('totalQuestions')}
                  required
                />
              </div>

              <div>
                <FieldLabel htmlFor={`${formId}-duration`} required>
                  المدة (دقيقة)
                </FieldLabel>
                <TextField
                  id={`${formId}-duration`}
                  type="number"
                  min="1"
                  value={form.durationMinutes}
                  onChange={updateField('durationMinutes')}
                  required
                />
              </div>

              <div>
                <FieldLabel htmlFor={`${formId}-pass`} required>
                  درجة النجاح (%)
                </FieldLabel>
                <TextField
                  id={`${formId}-pass`}
                  type="number"
                  min="0"
                  max="100"
                  value={form.passMarkPercentage}
                  onChange={updateField('passMarkPercentage')}
                  required
                />
              </div>

              <div>
                <FieldLabel htmlFor={`${formId}-difficulty`} required>
                  مستوى الصعوبة
                </FieldLabel>
                <TextField
                  id={`${formId}-difficulty`}
                  type="number"
                  min="1"
                  max="5"
                  value={form.difficultyTierLevel}
                  onChange={updateField('difficultyTierLevel')}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              <CheckboxField
                id={`${formId}-adaptive`}
                label="امتحان تكيفي"
                checked={form.isAdaptive}
                onChange={updateCheckbox('isAdaptive')}
              />
              <CheckboxField
                id={`${formId}-randomized`}
                label="أسئلة عشوائية"
                checked={form.isRandomized}
                onChange={updateCheckbox('isRandomized')}
              />
              <CheckboxField
                id={`${formId}-review`}
                label="السماح بالمراجعة بعد الإرسال"
                checked={form.allowReviewAfterSubmit}
                onChange={updateCheckbox('allowReviewAfterSubmit')}
              />
              <CheckboxField
                id={`${formId}-flagging`}
                label="السماح بتعليم الأسئلة للمراجعة"
                checked={form.allowFlaggingForReview}
                onChange={updateCheckbox('allowFlaggingForReview')}
              />
              <CheckboxField
                id={`${formId}-timer`}
                label="إظهار المؤقت للمتقدم"
                checked={form.timerVisibleToCandidate}
                onChange={updateCheckbox('timerVisibleToCandidate')}
              />
              <CheckboxField
                id={`${formId}-answers`}
                label="إظهار الإجابات الصحيحة بعد الامتحان"
                checked={form.showCorrectAnswersAfter}
                onChange={updateCheckbox('showCorrectAnswersAfter')}
              />
            </div>
          </div>

          <ModalFooter>
            <button type="submit" disabled={isSubmitting} className={primaryButtonClassName}>
              <span>{isSubmitting ? 'جاري الحفظ...' : isEdit ? 'حفظ التعديلات' : 'إنشاء الامتحان'}</span>
              <PlusIcon className="shrink-0 text-white" />
            </button>
            <button
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              className={secondaryButtonClassName}
            >
              إلغاء
            </button>
          </ModalFooter>
        </form>
      </div>
    </Modal>
  )
}
