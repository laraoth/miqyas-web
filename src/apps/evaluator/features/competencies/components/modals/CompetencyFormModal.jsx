import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import { COMPETENCY_STATUS_OPTIONS } from '../../constants/competenciesData.js'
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
import { CheckCircleIcon, CompetencyIcon, PlusIcon, SaveIcon } from '../icons.jsx'

const EMPTY_FORM = {
  name: '',
  description: '',
  status: 'active',
}

function getInitialForm(competency) {
  if (!competency) return EMPTY_FORM

  return {
    name: competency.name ?? '',
    description: competency.description ?? '',
    status: competency.status ?? 'active',
  }
}

export default function CompetencyFormModal({
  isOpen,
  onClose,
  onSubmit,
  competency = null,
  mode = 'create',
}) {
  const formId = useId()
  const isEdit = mode === 'edit'
  const [form, setForm] = useState(() => getInitialForm(competency))

  useEffect(() => {
    if (isOpen) {
      setForm(getInitialForm(competency))
    }
  }, [isOpen, competency])

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleClose = () => {
    onClose()
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit?.(competency, form)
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
          icon={CompetencyIcon}
          title={isEdit ? 'تعديل الكفاءة' : 'إضافة كفاءة جديدة'}
          description={
            isEdit
              ? 'تحديث بيانات الكفاءة وحالتها.'
              : 'إنشاء كفاءة جديدة لإطار التقييم المؤسسي.'
          }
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
              <FieldLabel htmlFor={`${formId}-description`} required>
                الوصف
              </FieldLabel>
              <TextAreaField
                id={`${formId}-description`}
                value={form.description}
                onChange={updateField('description')}
                placeholder="وصف مختصر للكفاءة ونطاق تطبيقها..."
                rows={3}
                required
              />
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
                {COMPETENCY_STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </SelectField>
            </div>
          </div>

          <ModalFooter>
            <button type="submit" className={primaryButtonClassName}>
              <span>{isEdit ? 'حفظ التعديلات' : 'إنشاء الكفاءة'}</span>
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
