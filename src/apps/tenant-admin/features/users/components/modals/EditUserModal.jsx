import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { USER_STATUS_OPTIONS } from '../../constants/usersData.js'
import { USER_TYPE_OPTIONS } from '../../constants/userTypes.js'
import { CheckCircleIcon, EditIcon, MailIcon, SaveIcon, UserIcon } from '../icons.jsx'
import {
  FieldLabel,
  MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  SelectField,
  TextField,
  primaryButtonClassName,
  secondaryButtonClassName,
} from './modalShared.jsx'

function getInitialForm(user) {
  if (!user) {
    return {
      firstName: '',
      lastName: '',
      email: '',
      externalEmployeeId: '',
      userType: '',
      status: 'active',
    }
  }

  const externalEmployeeId =
    user.externalEmployeeId && user.externalEmployeeId !== '—'
      ? user.externalEmployeeId
      : ''

  return {
    firstName: user.firstName ?? '',
    lastName: user.lastName ?? '',
    email: user.email && user.email !== '—' ? user.email : '',
    externalEmployeeId,
    userType: user.userType ?? '',
    status: user.status ?? 'active',
  }
}

export default function EditUserModal({
  isOpen,
  onClose,
  user,
  onSubmit,
  isSubmitting = false,
}) {
  const formId = useId()
  const [form, setForm] = useState(() => getInitialForm(user))
  const [fieldError, setFieldError] = useState('')

  useEffect(() => {
    if (isOpen && user) {
      setForm(getInitialForm(user))
      setFieldError('')
    }
  }, [isOpen, user])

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

    if (!form.userType) {
      setFieldError('يرجى اختيار نوع المستخدم.')
      return
    }

    try {
      await onSubmit?.(user, {
        ...form,
        isActive: form.status === 'active',
      })
      handleClose()
    } catch {
      // Parent handles error state.
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      showCloseButton={false}
      size="md"
      className={MODAL_CLASS_NAME}
      contentClassName="!flex-none overflow-visible p-0"
    >
      <div dir="rtl" className="flex flex-col">
        <ModalHeader
          icon={EditIcon}
          title="تعديل المستخدم"
          description="تحديث بيانات المستخدم. البريد الإلكتروني غير قابل للتعديل."
          onClose={handleClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col">
          {fieldError ? (
            <div className="mx-2.5 mt-2 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
              {fieldError}
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-x-2 gap-y-1.5 px-2.5 py-1.5 md:grid-cols-2">
            <div>
              <FieldLabel htmlFor={`${formId}-firstName`} required>
                الاسم الأول
              </FieldLabel>
              <TextField
                id={`${formId}-firstName`}
                icon={UserIcon}
                value={form.firstName}
                onChange={updateField('firstName')}
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-lastName`} required>
                الاسم الأخير
              </FieldLabel>
              <TextField
                id={`${formId}-lastName`}
                icon={UserIcon}
                value={form.lastName}
                onChange={updateField('lastName')}
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-email`}>البريد الإلكتروني</FieldLabel>
              <TextField
                id={`${formId}-email`}
                icon={MailIcon}
                type="email"
                value={form.email}
                dir="ltr"
                className="text-start"
                readOnly
                disabled
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-externalEmployeeId`}>الرقم الوظيفي</FieldLabel>
              <TextField
                id={`${formId}-externalEmployeeId`}
                value={form.externalEmployeeId}
                onChange={updateField('externalEmployeeId')}
                placeholder="EMP-000105"
                dir="ltr"
                className="text-start"
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-userType`} required>
                نوع المستخدم
              </FieldLabel>
              <SelectField
                id={`${formId}-userType`}
                value={form.userType}
                onChange={updateField('userType')}
                required
              >
                {USER_TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value} disabled={!option.value}>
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
                {USER_STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </SelectField>
            </div>
          </div>

          <ModalFooter>
            <button
              type="submit"
              disabled={isSubmitting}
              className={primaryButtonClassName}
            >
              <span>{isSubmitting ? 'جاري الحفظ...' : 'حفظ التعديلات'}</span>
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
