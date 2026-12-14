import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { USER_TYPE_OPTIONS } from '../../constants/userTypes.js'
import { MailIcon, MailSendIcon, SendIcon, UserIcon } from '../icons.jsx'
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
  userType: '',
  externalEmployeeId: '',
}

export default function InviteUserModal({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting = false,
}) {
  const formId = useId()
  const [form, setForm] = useState(INITIAL_FORM)

  useEffect(() => {
    if (isOpen) {
      setForm(INITIAL_FORM)
    }
  }, [isOpen])

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleClose = () => {
    setForm(INITIAL_FORM)
    onClose()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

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
          icon={MailSendIcon}
          title="دعوة مستخدم جديد"
          description="بنبعت دعوة بالبريد. إذا الإيميل ما وصل، بنعرض توكن التفعيل لتستخدميه في /accept-invite."
          onClose={handleClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col">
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

            <div className="md:col-span-2">
              <FieldLabel htmlFor={`${formId}-externalEmployeeId`}>
                الرقم الوظيفي (اختياري)
              </FieldLabel>
              <TextField
                id={`${formId}-externalEmployeeId`}
                value={form.externalEmployeeId}
                onChange={updateField('externalEmployeeId')}
                placeholder="EMP-999"
                dir="ltr"
                className="text-start"
              />
            </div>
          </div>

          <ModalFooter>
            <button type="submit" disabled={isSubmitting} className={primaryButtonClassName}>
              <span>{isSubmitting ? 'جاري الإرسال...' : 'إرسال الدعوة'}</span>
              <SendIcon className="shrink-0 text-white" />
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
