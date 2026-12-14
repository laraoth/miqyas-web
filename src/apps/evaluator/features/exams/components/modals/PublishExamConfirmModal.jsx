import Modal from '@/common/components/Modal/Modal.jsx'
import {
  CONFIRM_MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../../../tenant-admin/features/users/components/modals/modalShared.jsx'
import { PublishIcon } from '../icons.jsx'

export default function PublishExamConfirmModal({
  isOpen,
  onClose,
  exam,
  onConfirm,
}) {
  const handleClose = () => {
    onClose()
  }

  const handleConfirm = () => {
    onConfirm?.(exam)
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
        <ModalHeader icon={PublishIcon} title="نشر الاختبار" onClose={handleClose} />

        <div className="px-2.5 py-2">
          <p className="text-[13px] leading-5 text-[#64748B]">
            هل أنت متأكد من نشر هذا الاختبار؟ بعد النشر سيصبح متاحاً للمتقدمين ولا يمكن التراجع
            عن النشر من هذه الشاشة.
          </p>
          {exam?.name ? (
            <p className="mt-1 text-[13px] font-semibold leading-5 text-[#0A192F]">
              {exam.name}
            </p>
          ) : null}
        </div>

        <ModalFooter>
          <button type="button" onClick={handleConfirm} className={primaryButtonClassName}>
            نشر الاختبار
          </button>
          <button type="button" onClick={handleClose} className={secondaryButtonClassName}>
            إلغاء
          </button>
        </ModalFooter>
      </div>
    </Modal>
  )
}
