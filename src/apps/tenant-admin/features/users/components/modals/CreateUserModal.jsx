import { useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { USER_TYPE_OPTIONS } from '../../constants/userTypes.js'
import { KeyIcon, MailIcon, PlusIcon, UserIcon } from '../icons.jsx'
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

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  passwordConfirmation: '',
  userType: '',
}

export default function CreateUserModal({ isOpen, onClose, onSubmit, isSubmitting = false }) {
  const formId = useId()
  const [form, setForm] = useState(INITIAL_FORM)
  const [fieldError, setFieldError] = useState('')

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setFieldError('')
  }

  const handleClose = () => {
    setForm(INITIAL_FORM)
    setFieldError('')
    onClose()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (form.password !== form.passwordConfirmation) {
      setFieldError('كلمة المرور وتأكيدها غير متطابقين.')
      return
    }

    try {
      await onSubmit?.(form)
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
      className={MODAL_CLASS_NAME}
      contentClassName="!flex-none overflow-visible p-0"
    >
      <div dir="rtl" className="flex flex-col">
        <ModalHeader
          icon={UserIcon}
          title="إنشاء مستخدم جديد"
          description="إضافة مستخدم جديد مباشرة إلى المؤسسة مع تحديد نوعه."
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
              <FieldLabel htmlFor={`${formId}-email`} required>
                البريد الإلكتروني
              </FieldLabel>
              <TextField
                id={`${formId}-email`}
                icon={MailIcon}
                type="email"
                value={form.email}
                onChange={updateField('email')}
                placeholder="email@organization.com"
                dir="ltr"
                className="text-start"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-password`} required>
                كلمة المرور
              </FieldLabel>
              <TextField
                id={`${formId}-password`}
                icon={KeyIcon}
                type="password"
                value={form.password}
                onChange={updateField('password')}
                dir="ltr"
                className="text-start"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-passwordConfirmation`} required>
                تأكيد كلمة المرور
              </FieldLabel>
              <TextField
                id={`${formId}-passwordConfirmation`}
                icon={KeyIcon}
                type="password"
                value={form.passwordConfirmation}
                onChange={updateField('passwordConfirmation')}
                dir="ltr"
                className="text-start"
                required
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
          </div>

          <ModalFooter>
            <button
              type="submit"
              disabled={isSubmitting}
              className={primaryButtonClassName}
            >
              <span>{isSubmitting ? 'جاري الإنشاء...' : 'إنشاء المستخدم'}</span>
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
