import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import { getParentOptions } from '../../mappers/categoryMapper.js'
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
import { CategoryIcon, PlusIcon } from '../icons.jsx'

const EMPTY_FORM = {
  name: '',
  description: '',
  parentId: '',
}

export default function CategoryFormModal({
  isOpen,
  onClose,
  onSubmit,
  categories = [],
  isSubmitting = false,
}) {
  const formId = useId()
  const [form, setForm] = useState(EMPTY_FORM)

  useEffect(() => {
    if (isOpen) {
      setForm(EMPTY_FORM)
    }
  }, [isOpen])

  const parentOptions = getParentOptions(categories)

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
          icon={CategoryIcon}
          title="إضافة تصنيف جديد"
          description="إنشاء تصنيف جديد ضمن بنك الأسئلة."
          onClose={handleClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col">
          <div className="flex flex-col gap-1.5 px-2.5 py-1.5">
            <div>
              <FieldLabel htmlFor={`${formId}-name`} required>
                اسم التصنيف
              </FieldLabel>
              <TextField
                id={`${formId}-name`}
                icon={CategoryIcon}
                value={form.name}
                onChange={updateField('name')}
                placeholder="مثال: المعرفة العامة"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-description`}>الوصف</FieldLabel>
              <TextAreaField
                id={`${formId}-description`}
                value={form.description}
                onChange={updateField('description')}
                placeholder="وصف مختصر للتصنيف ونطاقه..."
                rows={3}
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-parent`}>التصنيف الأب</FieldLabel>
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
              <span>{isSubmitting ? 'جاري الإنشاء...' : 'إنشاء التصنيف'}</span>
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
