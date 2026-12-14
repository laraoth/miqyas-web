import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import { ROLE_CATEGORY_OPTIONS } from '../../constants/rolesData.js'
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
import { PlusIcon, SaveIcon, ShieldIcon } from '../icons.jsx'

const EMPTY_FORM = {
  name: '',
  description: '',
  category: 'examinee',
}

function getInitialForm(role) {
  if (!role) return EMPTY_FORM

  return {
    name: role.name ?? '',
    description: role.description ?? '',
    category: role.category || 'examinee',
  }
}

export default function RoleFormModal({
  isOpen,
  onClose,
  onSubmit,
  role = null,
  mode = 'create',
  isSubmitting = false,
  apiError = '',
}) {
  const formId = useId()
  const isEdit = mode === 'edit'
  const [form, setForm] = useState(() => getInitialForm(role))

  useEffect(() => {
    if (isOpen) {
      setForm(getInitialForm(role))
    }
  }, [isOpen, role])

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleClose = () => {
    onClose()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      await onSubmit?.(role, form)
      handleClose()
    } catch {
      // Parent handles apiError state.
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
          icon={ShieldIcon}
          title={isEdit ? 'تعديل الدور' : 'إنشاء دور جديد'}
          description={
            isEdit
              ? 'تحديث اسم الدور ووصفه وتصنيفه.'
              : 'إضافة دور جديد لمستخدمي المؤسسة.'
          }
          onClose={handleClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col">
          {apiError ? (
            <div className="mx-2.5 mt-1.5 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-2 py-1.5 text-[12px] text-[#B91C1C]">
              {apiError}
            </div>
          ) : null}

          <div className="flex flex-col gap-1.5 px-2.5 py-1.5">
            <div>
              <FieldLabel htmlFor={`${formId}-name`} required>
                اسم الدور
              </FieldLabel>
              <TextField
                id={`${formId}-name`}
                icon={ShieldIcon}
                value={form.name}
                onChange={updateField('name')}
                placeholder="مثال: مراقب الجلسات"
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
                placeholder="وصف مختصر لمسؤوليات الدور..."
                rows={2}
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-category`} required>
                التصنيف
              </FieldLabel>
              <SelectField
                id={`${formId}-category`}
                value={form.category}
                onChange={updateField('category')}
                required
              >
                {ROLE_CATEGORY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
                {form.category &&
                !ROLE_CATEGORY_OPTIONS.some((option) => option.value === form.category) ? (
                  <option value={form.category}>{form.category}</option>
                ) : null}
              </SelectField>
            </div>
          </div>

          <ModalFooter>
            <button type="submit" disabled={isSubmitting} className={primaryButtonClassName}>
              <span>
                {isSubmitting
                  ? isEdit
                    ? 'جاري الحفظ...'
                    : 'جاري الإنشاء...'
                  : isEdit
                    ? 'حفظ التعديلات'
                    : 'إنشاء الدور'}
              </span>
              {isEdit ? (
                <SaveIcon className="shrink-0 text-white" />
              ) : (
                <PlusIcon className="shrink-0 text-white" />
              )}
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
