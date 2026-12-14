import Modal from '@/common/components/Modal/Modal.jsx'
import {
  CONFIRM_MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'
import { SaveIcon, ShieldCheckIcon } from '../icons.jsx'

export default function SaveConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  isSubmitting = false,
}) {
  const handleConfirm = async () => {
    try {
      await onConfirm?.()
    } catch {
      // Parent handles error state.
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
          icon={ShieldCheckIcon}
          title="تأكيد حفظ التغييرات"
          onClose={onClose}
        />

        <div className="px-2.5 py-2">
          <p className="text-[13px] leading-5 text-[#64748B]">
            سيتم تطبيق سياسات الأمان الجديدة على جميع مستخدمي المؤسسة. هل تريد المتابعة؟
          </p>
        </div>

        <ModalFooter>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isSubmitting}
            className={primaryButtonClassName}
          >
            <span>{isSubmitting ? 'جاري الحفظ...' : 'حفظ التغييرات'}</span>
            <SaveIcon className="shrink-0 text-white" />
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
