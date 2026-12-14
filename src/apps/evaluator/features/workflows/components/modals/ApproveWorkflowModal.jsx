import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import {
  CONFIRM_MODAL_CLASS_NAME,
  FieldLabel,
  ModalFooter,
  ModalHeader,
  TextAreaField,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../../../tenant-admin/features/users/components/modals/modalShared.jsx'
import { getWorkflowTypeLabel } from '../../constants/workflowsData.js'
import { ApproveIcon } from '../icons.jsx'

export default function ApproveWorkflowModal({
  isOpen,
  onClose,
  workflow,
  onConfirm,
}) {
  const formId = useId()
  const [comment, setComment] = useState('')

  useEffect(() => {
    if (isOpen) {
      setComment('')
    }
  }, [isOpen])

  const handleClose = () => {
    onClose()
  }

  const handleConfirm = () => {
    onConfirm?.(workflow, comment)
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
        <ModalHeader icon={ApproveIcon} title="اعتماد الطلب" onClose={handleClose} />

        <div className="flex flex-col gap-1.5 px-2.5 py-2">
          <p className="text-[13px] leading-5 text-[#64748B]">
            هل أنت متأكد من اعتماد هذا الطلب؟ سيتم تسجيل الموافقة في سجل سير العمل.
          </p>

          {workflow ? (
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
              <p className="text-[12px] font-bold leading-4 text-[#14B8A6]">
                {workflow.workflowId}
              </p>
              <p className="mt-0.5 text-[11px] leading-4 text-[#64748B]">
                {getWorkflowTypeLabel(workflow.type)} — {workflow.relatedEntity.label}
              </p>
            </div>
          ) : null}

          <div>
            <FieldLabel htmlFor={`${formId}-comment`}>تعليق اختياري</FieldLabel>
            <TextAreaField
              id={`${formId}-comment`}
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="أضف ملاحظات على الاعتماد..."
              rows={3}
            />
          </div>
        </div>

        <ModalFooter>
          <button type="button" onClick={handleConfirm} className={primaryButtonClassName}>
            اعتماد الطلب
          </button>
          <button type="button" onClick={handleClose} className={secondaryButtonClassName}>
            إلغاء
          </button>
        </ModalFooter>
      </div>
    </Modal>
  )
}
