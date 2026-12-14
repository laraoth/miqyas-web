import Modal from '@/common/components/Modal/Modal.jsx'
import {
  CONFIRM_MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'
import { CheckBadgeIcon } from '../icons.jsx'

export default function ApproveVersionConfirmModal({
  isOpen,
  onClose,
  question,
  onConfirm,
  isSubmitting = false,
}) {
  const handleConfirm = async () => {
    try {
      await onConfirm?.(question)
    } catch {
      // Parent handles error.
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      showCloseButton={false}
      size="sm"
      className={CONFIRM_MODAL_CLASS_NAME}
      contentClassName="!flex-none overflow-visible p-0"
    >
      <div dir="rtl" className="flex flex-col">
        <ModalHeader
          icon={CheckBadgeIcon}
          title="اعتماد نسخة السؤال"
          onClose={onClose}
        />

        <div className="px-2.5 py-2">
          <p className="text-[13px] leading-5 text-[#64748B]">
            بدون اعتماد النسخة لن يظهر السؤال في أي جلسة امتحان. بعد الاعتماد يتم تفعيل القياس
            النفسي تلقائياً حتى يُختار السؤال في الجلسات.
          </p>
          {question?.title || question?.questionText ? (
            <p className="mt-1 text-[12px] font-medium leading-4 text-[#0A192F]">
              {question.title || question.questionText}
            </p>
          ) : null}
        </div>

        <ModalFooter>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isSubmitting}
            className={primaryButtonClassName}
          >
            <span>{isSubmitting ? 'جاري الاعتماد...' : 'اعتماد النسخة'}</span>
            <CheckBadgeIcon className="shrink-0 text-white" />
          </button>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className={secondaryButtonClassName}
          >
            إلغاء
          </button>
        </ModalFooter>
      </div>
    </Modal>
  )
}
