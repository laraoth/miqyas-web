import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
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
} from '../../../../../tenant-admin/features/users/components/modals/modalShared.jsx'
import { getParentOptions } from '../../constants/categoriesData.js'
import { CategoriesIcon, FolderIcon, PlusIcon, SaveIcon } from '../icons.jsx'

const EMPTY_FORM = {
  name: '',
  description: '',
  parentId: '',
}

function getInitialForm(category) {
  if (!category) return EMPTY_FORM

  return {
    name: category.name ?? '',
    description: category.description ?? '',
    parentId: category.parentId ?? '',
  }
}

export default function CategoryFormModal({
  isOpen,
  onClose,
  onSubmit,
  category = null,
  categories = [],
  mode = 'create',
}) {
  const formId = useId()
  const isEdit = mode === 'edit'
  const [form, setForm] = useState(() => getInitialForm(category))

  useEffect(() => {
    if (isOpen) {
      setForm(getInitialForm(category))
    }
  }, [isOpen, category])

  const parentOptions = getParentOptions(categories, category?.id).filter(
    (item) => item.parentId === null,
  )

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleClose = () => {
    onClose()
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit?.(category, {
      ...form,
      parentId: form.parentId || null,
    })
    handleClose()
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
          icon={CategoriesIcon}
          title={isEdit ? 'تعديل الفئة' : 'إضافة فئة جديدة'}
          description={
            isEdit
              ? 'تحديث بيانات الفئة وتصنيفها.'
              : 'إنشاء فئة جديدة لتنظيم بنك الأسئلة.'
          }
          onClose={handleClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col">
          <div className="flex flex-col gap-1.5 px-2.5 py-1.5">
            <div>
              <FieldLabel htmlFor={`${formId}-name`} required>
                اسم الفئة
              </FieldLabel>
              <TextField
                id={`${formId}-name`}
                icon={CategoriesIcon}
                value={form.name}
                onChange={updateField('name')}
                placeholder="مثال: القيادة الاستراتيجية"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-description`}>
                الوصف
              </FieldLabel>
              <TextAreaField
                id={`${formId}-description`}
                value={form.description}
                onChange={updateField('description')}
                placeholder="وصف مختصر لمحتوى الفئة..."
                rows={2}
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-parent`}>
                الفئة الأب (اختياري)
              </FieldLabel>
              <SelectField
                id={`${formId}-parent`}
                icon={FolderIcon}
                value={form.parentId}
                onChange={updateField('parentId')}
              >
                <option value="">بدون فئة أب (فئة رئيسية)</option>
                {parentOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </SelectField>
            </div>
          </div>

          <ModalFooter>
            <button type="submit" className={primaryButtonClassName}>
              <span>{isEdit ? 'حفظ التعديلات' : 'إنشاء الفئة'}</span>
              {isEdit ? (
                <SaveIcon className="shrink-0 text-white" />
              ) : (
                <PlusIcon className="shrink-0 text-white" />
              )}
            </button>
            <button type="button" onClick={handleClose} className={secondaryButtonClassName}>
              إلغاء
            </button>
          </ModalFooter>
        </form>
      </div>
    </Modal>
  )
}
