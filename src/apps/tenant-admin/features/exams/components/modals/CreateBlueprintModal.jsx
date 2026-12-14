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
import { PlusIcon, SaveIcon } from '../icons.jsx'

const INITIAL_FORM = {
  sectionId: '',
  competencyId: '',
  minQuestionsCount: '1',
  maxQuestionsCount: '1',
  minWeightPercentage: '100',
  maxWeightPercentage: '100',
  targetDifficulty: '',
  minDiscrimination: '0',
}

export default function CreateBlueprintModal({
  isOpen,
  onClose,
  onSubmit,
  sections = [],
  competencies = [],
  isSubmitting = false,
}) {
  const formId = useId()
  const [form, setForm] = useState(INITIAL_FORM)
  const [fieldError, setFieldError] = useState('')

  useEffect(() => {
    if (isOpen) {
      setForm({
        ...INITIAL_FORM,
        sectionId: sections[0]?.id ?? '',
      })
      setFieldError('')
    }
  }, [isOpen, sections])

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setFieldError('')
  }

  const handleClose = () => {
    setFieldError('')
    onClose()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!form.sectionId || !form.competencyId) {
      setFieldError('القسم والكفاءة مطلوبان.')
      return
    }

    const minQ = Number(form.minQuestionsCount)
    const maxQ = Number(form.maxQuestionsCount)
    const minW = Number(form.minWeightPercentage)
    const maxW = Number(form.maxWeightPercentage)

    if (maxQ < minQ) {
      setFieldError('max_questions يجب أن يكون ≥ min_questions.')
      return
    }

    if (maxW < minW) {
      setFieldError('max_weight يجب أن يكون ≥ min_weight.')
      return
    }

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
      size="md"
      className={cn(MODAL_CLASS_NAME, 'max-w-[520px]')}
      contentClassName="!flex-none overflow-visible p-0"
    >
      <div dir="rtl" className="flex flex-col">
        <ModalHeader
          icon={PlusIcon}
          title="إضافة Blueprint"
          description="يربط القسم بكفاءة وعدد/وزن الأسئلة. مجموع أوزان القسم يفضّل = 100."
          onClose={handleClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col">
          {fieldError ? (
            <div className="mx-2.5 mt-2 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
              {fieldError}
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-1.5 px-2.5 py-1.5 md:grid-cols-2">
            <div>
              <FieldLabel htmlFor={`${formId}-section`} required>
                القسم
              </FieldLabel>
              <SelectField
                id={`${formId}-section`}
                value={form.sectionId}
                onChange={updateField('sectionId')}
                required
              >
                <option value="" disabled>
                  اختر قسماً...
                </option>
                {sections.map((section) => (
                  <option key={section.id} value={section.id}>
                    {section.name} (#{section.sequence})
                  </option>
                ))}
              </SelectField>
            </div>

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
              <FieldLabel htmlFor={`${formId}-minQ`} required>
                min_questions
              </FieldLabel>
              <TextField
                id={`${formId}-minQ`}
                type="number"
                min="1"
                value={form.minQuestionsCount}
                onChange={updateField('minQuestionsCount')}
                dir="ltr"
                className="text-start"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-maxQ`} required>
                max_questions
              </FieldLabel>
              <TextField
                id={`${formId}-maxQ`}
                type="number"
                min="1"
                value={form.maxQuestionsCount}
                onChange={updateField('maxQuestionsCount')}
                dir="ltr"
                className="text-start"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-minW`} required>
                min_weight %
              </FieldLabel>
              <TextField
                id={`${formId}-minW`}
                type="number"
                min="1"
                max="100"
                value={form.minWeightPercentage}
                onChange={updateField('minWeightPercentage')}
                dir="ltr"
                className="text-start"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-maxW`} required>
                max_weight %
              </FieldLabel>
              <TextField
                id={`${formId}-maxW`}
                type="number"
                min="1"
                max="100"
                value={form.maxWeightPercentage}
                onChange={updateField('maxWeightPercentage')}
                dir="ltr"
                className="text-start"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-diff`}>target_difficulty (اختياري)</FieldLabel>
              <TextField
                id={`${formId}-diff`}
                type="number"
                min="0"
                max="1"
                step="0.01"
                value={form.targetDifficulty}
                onChange={updateField('targetDifficulty')}
                dir="ltr"
                className="text-start"
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-disc`}>min_discrimination</FieldLabel>
              <TextField
                id={`${formId}-disc`}
                type="number"
                min="0"
                max="1"
                step="0.01"
                value={form.minDiscrimination}
                onChange={updateField('minDiscrimination')}
                dir="ltr"
                className="text-start"
              />
            </div>
          </div>

          <ModalFooter>
            <button type="submit" disabled={isSubmitting} className={primaryButtonClassName}>
              <span>{isSubmitting ? 'جاري الإنشاء...' : 'إنشاء Blueprint'}</span>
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
