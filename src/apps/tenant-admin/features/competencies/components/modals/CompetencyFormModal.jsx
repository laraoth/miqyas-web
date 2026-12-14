import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import { getParentOptions } from '../../mappers/competencyMapper.js'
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
import { CompetencyIcon, PlusIcon } from '../icons.jsx'

const EMPTY_FORM = {
  name: '',
  description: '',
  parentId: '',
}

export default function CompetencyFormModal({
  isOpen,
  onClose,
  onSubmit,
  competencies = [],
  isSubmitting = false,
}) {
  const formId = useId()
  const [form, setForm] = useState(EMPTY_FORM)

  useEffect(() => {
    if (isOpen) {
      setForm(EMPTY_FORM)
    }
  }, [isOpen])

  const parentOptions = getParentOptions(competencies)

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleClose = () => {
    setForm(EMPTY_FORM)
    onClose()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      await onSubmit?.({
        ...form,
        parentId: form.parentId || null,
      })
      handleClose()
    } catch {
      // Error handled by parent.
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
          icon={CompetencyIcon}
          title="إضافة كفاءة جديدة"
          description="إنشاء كفاءة جديدة ضمن إطار التقييم المؤسسي."
          onClose={handleClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col">
          <div className="flex flex-col gap-1.5 px-2.5 py-1.5">
            <div>
              <FieldLabel htmlFor={`${formId}-name`} required>
                اسم الكفاءة
              </FieldLabel>
              <TextField
                id={`${formId}-name`}
                icon={CompetencyIcon}
                value={form.name}
                onChange={updateField('name')}
                placeholder="مثال: تحليل المخاطر"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-description`}>الوصف</FieldLabel>
              <TextAreaField
                id={`${formId}-description`}
                value={form.description}
                onChange={updateField('description')}
                placeholder="وصف مختصر للكفاءة ونطاق تطبيقها..."
                rows={3}
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-parent`}>الكفاءة الأب</FieldLabel>
              <SelectField
                id={`${formId}-parent`}
                value={form.parentId}
                onChange={updateField('parentId')}
              >
                <option value="">بدون أب (مستوى جذر)</option>
                {parentOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </SelectField>
            </div>
          </div>

          <ModalFooter>
            <button type="submit" disabled={isSubmitting} className={primaryButtonClassName}>
              <span>{isSubmitting ? 'جاري الإنشاء...' : 'إنشاء الكفاءة'}</span>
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
