import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import { getEmptyEnrollmentForm } from '../../mappers/enrollmentMapper.js'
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
import { PlusIcon } from '../icons.jsx'

export default function CreateEnrollmentModal({
  isOpen,
  onClose,
  onSubmit,
  users = [],
  cohorts = [],
  isSubmitting = false,
}) {
  const formId = useId()
  const [form, setForm] = useState(getEmptyEnrollmentForm())

  useEffect(() => {
    if (isOpen) setForm(getEmptyEnrollmentForm())
  }, [isOpen])

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      await onSubmit?.(form)
      onClose()
    } catch {
      // Parent handles error.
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
          icon={PlusIcon}
          title="إضافة مسجل"
          description="تسجيل متقدم في هذا الامتحان."
          onClose={onClose}
        />

        <form onSubmit={handleSubmit} className="flex flex-col">
          <div className="flex flex-col gap-1.5 px-2.5 py-1.5">
            <div>
              <FieldLabel htmlFor={`${formId}-candidate`} required>
                المتقدم
              </FieldLabel>
              <SelectField
                id={`${formId}-candidate`}
                value={form.candidateUserId}
                onChange={updateField('candidateUserId')}
                required
              >
                <option value="">اختر المتقدم</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name} ({user.email})
                  </option>
                ))}
              </SelectField>
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-cohort`}>المجموعة</FieldLabel>
              <SelectField
                id={`${formId}-cohort`}
                value={form.cohortId}
                onChange={updateField('cohortId')}
              >
                <option value="">بدون مجموعة</option>
                {cohorts.map((cohort) => (
                  <option key={cohort.id} value={cohort.id}>
                    {cohort.name}
                  </option>
                ))}
              </SelectField>
            </div>

            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor={`${formId}-start`} required>
                  بداية النافذة
                </FieldLabel>
                <TextField
                  id={`${formId}-start`}
                  type="date"
                  value={form.startWindowDate}
                  onChange={updateField('startWindowDate')}
                  required
                />
              </div>
              <div>
                <FieldLabel htmlFor={`${formId}-end`} required>
                  نهاية النافذة
                </FieldLabel>
                <TextField
                  id={`${formId}-end`}
                  type="date"
                  value={form.endWindowDate}
                  onChange={updateField('endWindowDate')}
                  required
                />
              </div>
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-attempts`} required>
                الحد الأقصى للمحاولات
              </FieldLabel>
              <TextField
                id={`${formId}-attempts`}
                type="number"
                min="1"
                value={form.maxAttemptsAllowed}
                onChange={updateField('maxAttemptsAllowed')}
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-notes`}>ملاحظات</FieldLabel>
              <TextAreaField
                id={`${formId}-notes`}
                value={form.enrollmentNotes}
                onChange={updateField('enrollmentNotes')}
                rows={2}
              />
            </div>
          </div>

          <ModalFooter>
            <button type="submit" disabled={isSubmitting} className={primaryButtonClassName}>
              {isSubmitting ? 'جاري الإضافة...' : 'إضافة المسجل'}
            </button>
            <button type="button" onClick={onClose} disabled={isSubmitting} className={secondaryButtonClassName}>
              إلغاء
            </button>
          </ModalFooter>
        </form>
      </div>
    </Modal>
  )
}
