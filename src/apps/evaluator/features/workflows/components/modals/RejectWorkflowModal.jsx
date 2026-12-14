import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import {
  CONFIRM_MODAL_CLASS_NAME,
  FieldLabel,
  ModalFooter,
  ModalHeader,
  TextAreaField,
  dangerButtonClassName,
  secondaryButtonClassName,
} from '../../../../../tenant-admin/features/users/components/modals/modalShared.jsx'
import { getWorkflowTypeLabel } from '../../constants/workflowsData.js'
import { RejectIcon } from '../icons.jsx'

export default function RejectWorkflowModal({
  isOpen,
  onClose,
  workflow,
  onConfirm,
}) {
  const formId = useId()
  const [reason, setReason] = useState('')

  useEffect(() => {
    if (isOpen) {
      setReason('')
    }
  }, [isOpen])

  const isValid = reason.trim().length > 0

  const handleClose = () => {
    onClose()
  }

  const handleConfirm = () => {
    if (!isValid) return
    onConfirm?.(workflow, reason.trim())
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
        <ModalHeader icon={RejectIcon} title="رفض الطلب" onClose={handleClose} />

        <div className="flex flex-col gap-1.5 px-2.5 py-2">
          <p className="text-[13px] leading-5 text-[#64748B]">
            يرجى توضيح سبب رفض الطلب. سيتم إشعار المنشئ بالقرار.
          </p>

          {workflow ? (
            <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-2">
              <p className="text-[12px] font-bold leading-4 text-[#DC2626]">
                {workflow.workflowId}
              </p>
              <p className="mt-0.5 text-[11px] leading-4 text-[#64748B]">
                {getWorkflowTypeLabel(workflow.type)} — {workflow.relatedEntity.label}
              </p>
            </div>
          ) : null}

          <div>
            <FieldLabel htmlFor={`${formId}-reason`} required>
              سبب الرفض
            </FieldLabel>
            <TextAreaField
              id={`${formId}-reason`}
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              placeholder="اشرح سبب رفض الطلب..."
              rows={3}
              required
            />
          </div>
        </div>

        <ModalFooter>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={!isValid}
            className={cn(dangerButtonClassName, !isValid && 'cursor-not-allowed opacity-50')}
          >
            رفض الطلب
          </button>
          <button type="button" onClick={handleClose} className={secondaryButtonClassName}>
            إلغاء
          </button>
        </ModalFooter>
      </div>
    </Modal>
  )
}
