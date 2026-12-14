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
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'
import { MoveIcon } from '../icons.jsx'

const EMPTY_FORM = {
  parentId: '',
}

export default function MoveCategoryModal({
  isOpen,
  onClose,
  category,
  categories = [],
  onSubmit,
  isSubmitting = false,
}) {
  const formId = useId()
  const [form, setForm] = useState(EMPTY_FORM)

  useEffect(() => {
    if (isOpen && category) {
      setForm({ parentId: category.parentId ?? '' })
    }
  }, [isOpen, category])

  const parentOptions = getParentOptions(categories, category?.id)

  const handleClose = () => {
    setForm(EMPTY_FORM)
    onClose()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      await onSubmit?.(category, {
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
          icon={MoveIcon}
          title="نقل التصنيف"
          description={
            category?.name
              ? `تغيير موقع "${category.name}" ضمن شجرة التصنيفات.`
              : 'تغيير التصنيف الأب.'
          }
          onClose={handleClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col">
          <div className="flex flex-col gap-1.5 px-2.5 py-1.5">
            <div>
              <FieldLabel htmlFor={`${formId}-parent`}>التصنيف الأب الجديد</FieldLabel>
              <SelectField
                id={`${formId}-parent`}
                value={form.parentId}
                onChange={(event) =>
                  setForm((current) => ({ ...current, parentId: event.target.value }))
                }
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
              <span>{isSubmitting ? 'جاري النقل...' : 'نقل التصنيف'}</span>
              <MoveIcon className="shrink-0 text-white" />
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
