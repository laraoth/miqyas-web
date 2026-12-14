import Modal from '@/common/components/Modal/Modal.jsx'
import {
  CONFIRM_MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'
import { PauseIcon, PlayIcon } from '../icons.jsx'

function SessionActionConfirmModal({
  isOpen,
  onClose,
  session,
  onConfirm,
  isSubmitting = false,
  icon,
  title,
  description,
  confirmLabel,
  submittingLabel,
}) {
  const handleClose = () => {
    if (isSubmitting) return
    onClose()
  }

  const handleConfirm = async () => {
    await onConfirm?.(session)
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
        <ModalHeader icon={icon} title={title} onClose={handleClose} />

        <div className="px-2.5 py-2">
          <p className="text-[13px] leading-5 text-[#64748B]">{description}</p>
          {session ? (
            <div className="mt-1 flex flex-col gap-0.5">
              <p className="text-[13px] font-semibold leading-5 text-[#0A192F]">
                {session.userName}
              </p>
              <p className="text-[11px] leading-4 text-[#64748B]">
                {session.assessmentName}
              </p>
            </div>
          ) : null}
        </div>

        <ModalFooter>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isSubmitting}
            className={primaryButtonClassName}
          >
            {isSubmitting ? submittingLabel : confirmLabel}
          </button>
          <button
            type="button"
            onClick={handleClose}
            disabled={isSubmitting}
            className={secondaryButtonClassName}
          >
            تراجع
          </button>
        </ModalFooter>
      </div>
    </Modal>
  )
}

export function SuspendSessionConfirmModal(props) {
  return (
    <SessionActionConfirmModal
      {...props}
      icon={PauseIcon}
      title="تعليق الجلسة"
      description="هل أنت متأكد من تعليق هذه الجلسة؟ سيتم إيقاف الاختبار مؤقتاً ويمكن استئنافه لاحقاً."
      confirmLabel="تعليق الجلسة"
      submittingLabel="جاري التعليق..."
    />
  )
}

export function ResumeSessionConfirmModal(props) {
  return (
    <SessionActionConfirmModal
      {...props}
      icon={PlayIcon}
      title="استئناف الجلسة"
      description="هل أنت متأكد من استئناف هذه الجلسة؟ سيتمكن المرشح من متابعة الاختبار من حيث توقف."
      confirmLabel="استئناف الجلسة"
      submittingLabel="جاري الاستئناف..."
    />
  )
}
