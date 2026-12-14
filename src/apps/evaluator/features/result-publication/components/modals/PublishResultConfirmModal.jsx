import Modal from '@/common/components/Modal/Modal.jsx'
import {
  CONFIRM_MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../../../tenant-admin/features/users/components/modals/modalShared.jsx'
import {
  formatScore,
  getWorkflowStatusLabel,
} from '../../constants/resultPublicationData.js'
import { PublishIcon } from '../icons.jsx'

export default function PublishResultConfirmModal({
  isOpen,
  onClose,
  session,
  onConfirm,
  isSubmitting = false,
}) {
  const handleClose = () => {
    if (isSubmitting) return
    onClose()
  }

  const handleConfirm = async () => {
    await onConfirm?.(session)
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
        <ModalHeader icon={PublishIcon} title="نشر النتيجة" onClose={handleClose} />

        <div className="px-2.5 py-2">
          <p className="text-[13px] leading-5 text-[#64748B]">
            هل أنت متأكد من نشر هذه النتيجة؟ بعد النشر ستصبح متاحة للمرشح ولا يمكن تعديلها من
            هذه الصفحة.
          </p>

          {session ? (
            <div className="mt-2 flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] leading-4 text-[#64748B]">المرشح</span>
                <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                  {session.candidateName}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] leading-4 text-[#64748B]">الاختبار</span>
                <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                  {session.examName}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] leading-4 text-[#64748B]">الدرجة النهائية</span>
                <span className="text-[13px] font-bold leading-5 text-[#047857]">
                  {formatScore(session.scoreAfterPenalties, session.maxScore)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] leading-4 text-[#64748B]">حالة النتيجة</span>
                <span className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                  {session.resultStatus === 'final' ? 'نهائية' : session.resultStatus || '—'}
                </span>
              </div>
              <p className="mt-0.5 text-[10px] leading-4 text-[#94A3B8]">
                {session.canPublish
                  ? 'جاهزة للنشر النهائي'
                  : getWorkflowStatusLabel(session.workflowStatus)}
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
            {isSubmitting ? 'جاري النشر...' : 'نشر النتيجة'}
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
