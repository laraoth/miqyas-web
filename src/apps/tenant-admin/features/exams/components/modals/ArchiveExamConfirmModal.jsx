import Modal from '@/common/components/Modal/Modal.jsx'
import {
  CONFIRM_MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'
import { ArchiveIcon } from '../icons.jsx'

export default function ArchiveExamConfirmModal({
  isOpen,
  onClose,
  exam,
  onConfirm,
  isSubmitting = false,
}) {
  const handleConfirm = async () => {
    try {
      await onConfirm?.(exam)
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
        <ModalHeader icon={ArchiveIcon} title="أرشفة الامتحان" onClose={onClose} />
        <div className="px-2.5 py-2">
          <p className="text-[13px] leading-5 text-[#64748B]">
            سيتم أرشفة الامتحان ولن يكون متاحًا للتسجيل الجديد.
          </p>
          {exam?.name ? (
            <p className="mt-1 text-[13px] font-semibold text-[#0A192F]">{exam.name}</p>
          ) : null}
        </div>
        <ModalFooter>
          <button type="button" onClick={handleConfirm} disabled={isSubmitting} className={primaryButtonClassName}>
            {isSubmitting ? 'جاري الأرشفة...' : 'أرشفة الامتحان'}
          </button>
          <button type="button" onClick={onClose} disabled={isSubmitting} className={secondaryButtonClassName}>
            إلغاء
          </button>
        </ModalFooter>
      </div>
    </Modal>
  )
}
