import Modal from '@/common/components/Modal/Modal.jsx'
import {
  CONFIRM_MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  dangerButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'
import { TrashIcon } from '../icons.jsx'

export default function DeleteEnrollmentConfirmModal({
  isOpen,
  onClose,
  enrollment,
  onConfirm,
  isSubmitting = false,
}) {
  const handleConfirm = async () => {
    try {
      await onConfirm?.(enrollment)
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
        <ModalHeader icon={TrashIcon} title="حذف التسجيل" onClose={onClose} />
        <div className="px-2.5 py-2">
          <p className="text-[13px] leading-5 text-[#64748B]">
            هل أنت متأكد من حذف تسجيل هذا المتقدم من الامتحان؟
          </p>
          {enrollment?.candidateName ? (
            <p className="mt-1 text-[13px] font-semibold text-[#0A192F]">
              {enrollment.candidateName}
            </p>
          ) : null}
        </div>
        <ModalFooter>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isSubmitting}
            className={dangerButtonClassName}
          >
            {isSubmitting ? 'جاري الحذف...' : 'حذف التسجيل'}
          </button>
          <button type="button" onClick={onClose} disabled={isSubmitting} className={secondaryButtonClassName}>
            إلغاء
          </button>
        </ModalFooter>
      </div>
    </Modal>
  )
}
