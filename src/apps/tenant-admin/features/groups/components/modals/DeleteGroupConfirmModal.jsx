import Modal from '@/common/components/Modal/Modal.jsx'
import {
  CONFIRM_MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  dangerButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'
import { TrashIcon } from '../icons.jsx'

export default function DeleteGroupConfirmModal({
  isOpen,
  onClose,
  group,
  onConfirm,
  isSubmitting = false,
  apiError = '',
}) {
  const handleClose = () => {
    onClose()
  }

  const handleConfirm = async () => {
    try {
      await onConfirm?.(group)
    } catch {
      // Parent handles apiError state.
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
        <ModalHeader icon={TrashIcon} title="حذف المجموعة" onClose={handleClose} />

        <div className="px-2.5 py-2">
          <p className="text-[13px] leading-5 text-[#64748B]">
            هل أنت متأكد من حذف هذه المجموعة؟ سيتم إزالة جميع الأعضاء المرتبطين بها.
          </p>
          {group?.name ? (
            <p className="mt-1 text-[13px] font-semibold leading-5 text-[#0A192F]">
              {group.name}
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
            {isSubmitting ? 'جاري الحذف...' : 'حذف المجموعة'}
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
      </div>
    </Modal>
  )
}
