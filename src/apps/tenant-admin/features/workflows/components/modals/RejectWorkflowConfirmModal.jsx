import Modal from '@/common/components/Modal/Modal.jsx'
import {
  CONFIRM_MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'

export default function RejectWorkflowConfirmModal({
  isOpen,
  onClose,
  workflow,
  onConfirm,
  isSubmitting = false,
}) {
  const handleConfirm = async () => {
    try {
      await onConfirm?.(workflow)
    } catch {
      // Parent surfaces error.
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
        <ModalHeader title="رفض طلب سير العمل" onClose={onClose} />
        <div className="px-2.5 py-2">
          <p className="text-[13px] leading-5 text-[#64748B]">
            سيتم رفض الطلب عبر API بدون محتوى إضافي في الـ body.
          </p>
          {workflow ? (
            <p className="mt-2 font-mono text-[12px] font-semibold text-[#0A192F]" dir="ltr">
              {workflow.workflowId}
            </p>
          ) : null}
        </div>
        <ModalFooter>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isSubmitting}
            className="inline-flex items-center justify-center rounded-xl bg-[#DC2626] px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-[#B91C1C] disabled:opacity-60"
          >
            {isSubmitting ? 'جاري الرفض...' : 'رفض'}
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
