import Modal from '@/common/components/Modal/Modal.jsx'
import {
  CONFIRM_MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'
import { formatScore } from '../../constants/resultsData.js'
import { UploadIcon } from '../icons.jsx'

export default function PublishResultsModal({
  isOpen,
  onClose,
  result,
  onConfirm,
  isSubmitting = false,
}) {
  const handleClose = () => {
    if (isSubmitting) return
    onClose()
  }

  const handleConfirm = async () => {
    await onConfirm?.(result)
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
        <ModalHeader icon={UploadIcon} title="نشر النتائج" onClose={handleClose} />

        <div className="px-2.5 py-2">
          <p className="text-[13px] leading-5 text-[#64748B]">
            هل أنت متأكد من نشر نتيجة هذه الجلسة؟ بعد النشر سيتمكن المرشح من الاطلاع على نتيجته.
          </p>
          {result ? (
            <div className="mt-1 flex flex-col gap-0.5">
              <p className="text-[13px] font-semibold leading-5 text-[#0A192F]">
                {result.candidateName}
              </p>
              <p className="text-[11px] leading-4 text-[#64748B]">
                {result.examName} • {formatScore(result.scoreAfterPenalties ?? result.finalScore)}
              </p>
            </div>
          ) : null}
        </div>

        <ModalFooter>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isSubmitting}
            className={primaryButtonClassName}
          >
            {isSubmitting ? 'جاري النشر...' : 'نشر النتائج'}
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
