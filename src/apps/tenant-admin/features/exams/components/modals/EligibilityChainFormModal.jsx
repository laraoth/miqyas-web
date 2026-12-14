import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import {
  CONDITION_TYPE_OPTIONS,
  LOGICAL_OPERATOR_OPTIONS,
  getEligibilityFormFromChain,
  getEmptyEligibilityForm,
} from '../../mappers/eligibilityMapper.js'
import {
  FieldLabel,
  MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  SelectField,
  TextField,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'
import { EditIcon, PlusIcon } from '../icons.jsx'

export default function EligibilityChainFormModal({
  isOpen,
  onClose,
  onSubmit,
  chain = null,
  mode = 'create',
  nextStepNumber = 1,
  prerequisiteExams = [],
  isSubmitting = false,
  apiError = '',
}) {
  const formId = useId()
  const isEdit = mode === 'edit'
  const [form, setForm] = useState(() =>
    isEdit ? getEligibilityFormFromChain(chain) : getEmptyEligibilityForm(nextStepNumber),
  )

  useEffect(() => {
    if (!isOpen) return
    setForm(
      isEdit ? getEligibilityFormFromChain(chain) : getEmptyEligibilityForm(nextStepNumber),
    )
  }, [isOpen, isEdit, chain, nextStepNumber])

  const updateField = (field) => (event) => {
    const value =
      event.target.type === 'checkbox' ? event.target.checked : event.target.value
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      await onSubmit?.(form)
      onClose()
    } catch {
      // Parent handles apiError.
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      showCloseButton={false}
      size="md"
      className={cn(MODAL_CLASS_NAME, 'max-w-[480px]')}
      contentClassName="!flex-none overflow-visible p-0"
    >
      <div dir="rtl" className="flex flex-col">
        <ModalHeader
          icon={isEdit ? EditIcon : PlusIcon}
          title={isEdit ? 'تعديل شرط الأهلية' : 'إضافة شرط أهلية'}
          description="تحديد شرط يجب تحقيقه قبل التسجيل أو دخول الامتحان."
          onClose={onClose}
        />

        <form onSubmit={handleSubmit} className="flex flex-col">
          {apiError ? (
            <div className="mx-2.5 mt-1.5 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-2 py-1.5 text-[12px] text-[#B91C1C]">
              {apiError}
            </div>
          ) : null}

          <div className="flex flex-col gap-1.5 px-2.5 py-1.5">
            <div>
              <FieldLabel htmlFor={`${formId}-step`} required>
                رقم الخطوة
              </FieldLabel>
              <TextField
                id={`${formId}-step`}
                type="number"
                min="1"
                value={form.stepNumber}
                onChange={updateField('stepNumber')}
                dir="ltr"
                className="text-start"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-type`} required>
                نوع الشرط
              </FieldLabel>
              <SelectField
                id={`${formId}-type`}
                value={form.conditionType}
                onChange={updateField('conditionType')}
                required
              >
                {CONDITION_TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
                {form.conditionType &&
                !CONDITION_TYPE_OPTIONS.some((option) => option.value === form.conditionType) ? (
                  <option value={form.conditionType}>{form.conditionType}</option>
                ) : null}
              </SelectField>
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-score`}>الدرجة المطلوبة (%)</FieldLabel>
              <TextField
                id={`${formId}-score`}
                type="number"
                min="0"
                max="100"
                value={form.minScoreRequired}
                onChange={updateField('minScoreRequired')}
                dir="ltr"
                className="text-start"
                placeholder="70"
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-prerequisite`}>امتحان سابق (اختياري)</FieldLabel>
              <SelectField
                id={`${formId}-prerequisite`}
                value={form.prerequisiteExamId}
                onChange={updateField('prerequisiteExamId')}
              >
                <option value="">بدون امتحان سابق</option>
                {prerequisiteExams.map((exam) => (
                  <option key={exam.id} value={exam.id}>
                    {exam.name}
                  </option>
                ))}
              </SelectField>
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-operator`} required>
                العامل المنطقي
              </FieldLabel>
              <SelectField
                id={`${formId}-operator`}
                value={form.logicalOperator}
                onChange={updateField('logicalOperator')}
                required
              >
                {LOGICAL_OPERATOR_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </SelectField>
            </div>

            <label
              htmlFor={`${formId}-override`}
              className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1.5"
            >
              <input
                id={`${formId}-override`}
                type="checkbox"
                checked={form.overrideAvailable}
                onChange={updateField('overrideAvailable')}
                className="size-2 shrink-0 rounded border-[#E2E8F0] text-[#14B8A6] focus:ring-[#14B8A6]/20"
              />
              <span className="text-[12px] font-medium text-[#334155]">
                السماح بتجاوز الشرط يدوياً
              </span>
            </label>
          </div>

          <ModalFooter>
            <button type="submit" disabled={isSubmitting} className={primaryButtonClassName}>
              <span>
                {isSubmitting
                  ? isEdit
                    ? 'جاري الحفظ...'
                    : 'جاري الإضافة...'
                  : isEdit
                    ? 'حفظ التعديلات'
                    : 'إضافة الشرط'}
              </span>
              {isEdit ? (
                <EditIcon className="shrink-0 text-white" />
              ) : (
                <PlusIcon className="shrink-0 text-white" />
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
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
