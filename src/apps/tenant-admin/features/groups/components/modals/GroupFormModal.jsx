import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import {
  COHORT_TYPE_OPTIONS,
  GROUP_STATUS_OPTIONS,
  generateCohortCode,
} from '../../constants/groupsData.js'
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
import { CheckCircleIcon, LayersIcon, PlusIcon, SaveIcon } from '../icons.jsx'

const EMPTY_FORM = {
  name: '',
  code: '',
  description: '',
  type: 'training',
  status: 'active',
}

function getInitialForm(group) {
  if (!group) return EMPTY_FORM

  return {
    name: group.name ?? '',
    code: group.code ?? '',
    description: group.description ?? '',
    type: group.cohortType ?? 'training',
    status: group.status ?? 'active',
  }
}

export default function GroupFormModal({
  isOpen,
  onClose,
  onSubmit,
  group = null,
  mode = 'create',
  isSubmitting = false,
  apiError = '',
}) {
  const formId = useId()
  const isEdit = mode === 'edit'
  const [form, setForm] = useState(() => getInitialForm(group))

  useEffect(() => {
    if (isOpen) {
      setForm(getInitialForm(group))
    }
  }, [isOpen, group])

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleNameChange = (event) => {
    const name = event.target.value
    setForm((current) => ({
      ...current,
      name,
      code: !isEdit && !current.code ? generateCohortCode(name) : current.code,
    }))
  }

  const handleClose = () => {
    onClose()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      await onSubmit?.(group, {
        ...form,
        code: form.code.trim() || generateCohortCode(form.name),
      })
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
          icon={LayersIcon}
          title={isEdit ? 'تعديل المجموعة' : 'إنشاء مجموعة جديدة'}
          description={
            isEdit
              ? 'تحديث بيانات المجموعة وحالتها.'
              : 'إنشاء مجموعة جديدة لتنظيم المستخدمين.'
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
                اسم المجموعة
              </FieldLabel>
              <TextField
                id={`${formId}-name`}
                icon={LayersIcon}
                value={form.name}
                onChange={handleNameChange}
                placeholder="مثال: فريق التقييم الأكاديمي"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-code`} required>
                رمز المجموعة
              </FieldLabel>
              <TextField
                id={`${formId}-code`}
                value={form.code}
                onChange={updateField('code')}
                placeholder="COH-Q2-ENG"
                dir="ltr"
                className="text-start font-mono"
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
                placeholder="وصف مختصر لغرض المجموعة..."
                rows={2}
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-type`} required>
                نوع المجموعة
              </FieldLabel>
              <SelectField
                id={`${formId}-type`}
                icon={LayersIcon}
                value={form.type}
                onChange={updateField('type')}
                required
              >
                {COHORT_TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </SelectField>
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-status`} required>
                الحالة
              </FieldLabel>
              <SelectField
                id={`${formId}-status`}
                icon={CheckCircleIcon}
                value={form.status}
                onChange={updateField('status')}
                required
              >
                {GROUP_STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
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
                    : 'إنشاء المجموعة'}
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
