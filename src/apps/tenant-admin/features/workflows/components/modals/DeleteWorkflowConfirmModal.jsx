import Modal from '@/common/components/Modal/Modal.jsx'
import {
  CONFIRM_MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  dangerButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'
import { TrashIcon } from '../icons.jsx'

export default function DeleteWorkflowConfirmModal({
  isOpen,
  onClose,
  workflow,
  onConfirm,
}) {
  const handleClose = () => {
    onClose()
  }

  const handleConfirm = () => {
    onConfirm?.(workflow)
    handleClose()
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
        <ModalHeader icon={TrashIcon} title="حذف سير العمل" onClose={handleClose} />

        <div className="px-2.5 py-2">
          <p className="text-[13px] leading-5 text-[#64748B]">
            هل أنت متأكد من حذف سير العمل هذا؟
          </p>
          {workflow ? (
            <p className="mt-1 text-[13px] font-semibold leading-5 text-[#0A192F]">
              {workflow.name}
            </p>
          ) : null}
        </div>

        <ModalFooter>
          <button type="button" onClick={handleConfirm} className={dangerButtonClassName}>
            حذف
          </button>
          <button type="button" onClick={handleClose} className={secondaryButtonClassName}>
            إلغاء
          </button>
        </ModalFooter>
      </div>
    </Modal>
  )
}
