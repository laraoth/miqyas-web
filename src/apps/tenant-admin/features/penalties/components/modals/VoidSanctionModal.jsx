import { useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import {
  CONFIRM_MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  TextAreaField,
  dangerButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'

export default function VoidSanctionModal({
  isOpen,
  onClose,
  sanction,
  onConfirm,
  isSubmitting = false,
}) {
  const [reason, setReason] = useState('')

  const handleClose = () => {
    if (isSubmitting) return
    setReason('')
    onClose()
  }

  const handleConfirm = async () => {
    if (!reason.trim()) return
    await onConfirm?.(sanction, reason.trim())
    setReason('')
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
        <ModalHeader title="إلغاء العقوبة" onClose={handleClose} />
        <div className="px-2.5 py-2">
          <p className="mb-2 text-[13px] leading-5 text-[#64748B]">
            سيتم إلغاء هذه العقوبة المطبّقة على الجلسة. أدخلي السبب (مطلوب من الـ API).
          </p>
          {sanction ? (
            <p className="mb-2 text-[12px] font-semibold text-[#0A192F]">
              {sanction.candidateName} — {sanction.violationLabel} — {sanction.penaltyLabel}
            </p>
          ) : null}
          <TextAreaField
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            placeholder="سبب الإلغاء"
            rows={3}
          />
        </div>
        <ModalFooter>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isSubmitting || !reason.trim()}
            className={dangerButtonClassName}
          >
            {isSubmitting ? 'جاري الإلغاء...' : 'إلغاء العقوبة'}
          </button>
          <button
            type="button"
            onClick={handleClose}
            disabled={isSubmitting}
            className={secondaryButtonClassName}
          >
            تراجع
          </button>
        </ModalFooter>
      </div>
    </Modal>
  )
}
