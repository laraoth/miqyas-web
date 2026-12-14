import Modal from '@/common/components/Modal/Modal.jsx'
import {
  CONFIRM_MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  dangerButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'
import { TrashIcon } from '../icons.jsx'

export default function DeleteEligibilityConfirmModal({
  isOpen,
  onClose,
  chain,
  onConfirm,
  isSubmitting = false,
  apiError = '',
}) {
  const handleConfirm = async () => {
    try {
      await onConfirm?.(chain)
    } catch {
      // Parent handles apiError.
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
        <ModalHeader icon={TrashIcon} title="حذف شرط الأهلية" onClose={onClose} />
        <div className="px-2.5 py-2">
          <p className="text-[13px] leading-5 text-[#64748B]">
            هل أنت متأكد من حذف هذا الشرط من سلسلة الأهلية؟
          </p>
          {chain ? (
            <p className="mt-1 text-[13px] font-semibold text-[#0A192F]">
              الخطوة {chain.stepNumber} — {chain.conditionTypeLabel}
            </p>
          ) : null}
          {apiError ? (
            <p className="mt-2 text-[12px] leading-4 text-[#B91C1C]">{apiError}</p>
          ) : null}
        </div>
        <ModalFooter>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isSubmitting}
            className={dangerButtonClassName}
          >
            {isSubmitting ? 'جاري الحذف...' : 'حذف الشرط'}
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
