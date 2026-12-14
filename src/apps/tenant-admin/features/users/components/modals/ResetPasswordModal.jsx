import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { KeyIcon, SendIcon } from '../icons.jsx'
import {
  CONFIRM_MODAL_CLASS_NAME,
  FieldLabel,
  ModalFooter,
  ModalHeader,
  TextField,
  primaryButtonClassName,
  secondaryButtonClassName,
} from './modalShared.jsx'

const INITIAL_FORM = {
  newPassword: '',
  newPasswordConfirmation: '',
}

export default function ResetPasswordModal({
  isOpen,
  onClose,
  user,
  onConfirm,
  isSubmitting = false,
}) {
  const formId = useId()
  const [form, setForm] = useState(INITIAL_FORM)
  const [fieldError, setFieldError] = useState('')

  useEffect(() => {
    if (isOpen) {
      setForm(INITIAL_FORM)
      setFieldError('')
    }
  }, [isOpen])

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

    if (!form.newPassword || !form.newPasswordConfirmation) {
      setFieldError('يرجى إدخال كلمة المرور وتأكيدها.')
      return
    }

    if (form.newPassword !== form.newPasswordConfirmation) {
      setFieldError('كلمة المرور وتأكيدها غير متطابقين.')
      return
    }

    try {
      await onConfirm?.(user, form)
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
      size="sm"
      className={CONFIRM_MODAL_CLASS_NAME}
      contentClassName="!flex-none overflow-visible p-0"
    >
      <div dir="rtl" className="flex flex-col">
        <ModalHeader
          icon={KeyIcon}
          title="إعادة تعيين كلمة المرور"
          onClose={handleClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col">
          <div className="px-2.5 py-2">
            <p className="text-[13px] leading-5 text-[#64748B]">
              أدخل كلمة مرور جديدة للمستخدم. سيتم تطبيقها مباشرة على الحساب.
            </p>
            {user?.email ? (
              <p className="mt-1 text-[12px] font-medium leading-4 text-[#0A192F]" dir="ltr">
                {user.email}
              </p>
            ) : null}

            {fieldError ? (
              <div className="mt-2 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
                {fieldError}
              </div>
            ) : null}

            <div className="mt-2 flex flex-col gap-1.5">
              <div>
                <FieldLabel htmlFor={`${formId}-newPassword`} required>
                  كلمة المرور الجديدة
                </FieldLabel>
                <TextField
                  id={`${formId}-newPassword`}
                  icon={KeyIcon}
                  type="password"
                  value={form.newPassword}
                  onChange={updateField('newPassword')}
                  dir="ltr"
                  className="text-start"
                  required
                />
              </div>

              <div>
                <FieldLabel htmlFor={`${formId}-newPasswordConfirmation`} required>
                  تأكيد كلمة المرور
                </FieldLabel>
                <TextField
                  id={`${formId}-newPasswordConfirmation`}
                  icon={KeyIcon}
                  type="password"
                  value={form.newPasswordConfirmation}
                  onChange={updateField('newPasswordConfirmation')}
                  dir="ltr"
                  className="text-start"
                  required
                />
              </div>
            </div>
          </div>

          <ModalFooter>
            <button
              type="submit"
              disabled={isSubmitting}
              className={primaryButtonClassName}
            >
              <span>{isSubmitting ? 'جاري الحفظ...' : 'تعيين كلمة المرور'}</span>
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
