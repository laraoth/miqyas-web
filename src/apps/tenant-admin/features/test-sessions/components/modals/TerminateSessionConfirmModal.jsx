import Modal from '@/common/components/Modal/Modal.jsx'
import {
  CONFIRM_MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  dangerButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'
import { StopIcon } from '../icons.jsx'

export default function TerminateSessionConfirmModal({
  isOpen,
  onClose,
  session,
  onConfirm,
  isSubmitting = false,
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
        <ModalHeader icon={StopIcon} title="إنهاء الجلسة" onClose={handleClose} />

        <div className="px-2.5 py-2">
          <p className="text-[13px] leading-5 text-[#64748B]">
            هل أنت متأكد من إنهاء هذه الجلسة؟ سيتم إيقاف الاختبار فوراً ولن يتمكن
            المستخدم من المتابعة.
          </p>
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
            className={dangerButtonClassName}
          >
            {isSubmitting ? 'جاري الإنهاء...' : 'إنهاء الجلسة'}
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
