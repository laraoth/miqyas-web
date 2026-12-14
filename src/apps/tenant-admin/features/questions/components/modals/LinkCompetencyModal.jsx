import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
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
import { LinkIcon, SaveIcon } from '../icons.jsx'

const INITIAL_FORM = {
  competencyId: '',
  weightPercentage: '100',
  isPrimaryCompetency: true,
}

export default function LinkCompetencyModal({
  isOpen,
  onClose,
  onSubmit,
  question = null,
  competencies = [],
  isSubmitting = false,
}) {
  const formId = useId()
  const [form, setForm] = useState(INITIAL_FORM)
  const [fieldError, setFieldError] = useState('')

  useEffect(() => {
    if (isOpen) {
      setForm(INITIAL_FORM)
      setFieldError('')
    }
  }, [isOpen])

  const updateField = (field) => (event) => {
    const value =
      event.target.type === 'checkbox' ? event.target.checked : event.target.value
    setForm((current) => ({ ...current, [field]: value }))
    setFieldError('')
  }

  const handleClose = () => {
    setForm(INITIAL_FORM)
    setFieldError('')
    onClose()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!form.competencyId) {
      setFieldError('يرجى اختيار كفاءة.')
      return
    }

    const weight = Number(form.weightPercentage)
    if (!Number.isFinite(weight) || weight <= 0 || weight > 100) {
      setFieldError('نسبة الوزن يجب أن تكون بين 1 و 100.')
      return
    }

    try {
      await onSubmit?.(question, form)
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
      size="md"
      className={cn(MODAL_CLASS_NAME, 'max-w-[460px]')}
      contentClassName="!flex-none overflow-visible p-0"
    >
      <div dir="rtl" className="flex flex-col">
        <ModalHeader
          icon={LinkIcon}
          title="ربط كفاءة بالسؤال"
          description={question?.title || question?.questionText || 'ربط إلزامي قبل استخدام السؤال في جلسة.'}
          onClose={handleClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col">
          {fieldError ? (
            <div className="mx-2.5 mt-2 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
              {fieldError}
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-1.5 px-2.5 py-1.5">
            <div>
              <FieldLabel htmlFor={`${formId}-competency`} required>
                الكفاءة
              </FieldLabel>
              <SelectField
                id={`${formId}-competency`}
                value={form.competencyId}
                onChange={updateField('competencyId')}
                required
              >
                <option value="" disabled>
                  اختر كفاءة...
                </option>
                {competencies.map((competency) => (
                  <option key={competency.id} value={competency.id}>
                    {'—'.repeat(competency.depth || 0)}
                    {competency.depth ? ' ' : ''}
                    {competency.name}
                  </option>
                ))}
              </SelectField>
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-weight`} required>
                نسبة الوزن (%)
              </FieldLabel>
              <TextField
                id={`${formId}-weight`}
                type="number"
                min="1"
                max="100"
                step="1"
                value={form.weightPercentage}
                onChange={updateField('weightPercentage')}
                dir="ltr"
                className="text-start"
                required
              />
            </div>

            <label className="mt-1 flex items-center gap-2 text-[13px] text-[#334155]">
              <input
                type="checkbox"
                checked={form.isPrimaryCompetency}
                onChange={updateField('isPrimaryCompetency')}
                className="size-3.5 rounded border-[#CBD5E1]"
              />
              كفاءة أساسية للسؤال
            </label>
          </div>

          <ModalFooter>
            <button type="submit" disabled={isSubmitting} className={primaryButtonClassName}>
              <span>{isSubmitting ? 'جاري الربط...' : 'ربط الكفاءة'}</span>
              <SaveIcon className="shrink-0 text-white" />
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
