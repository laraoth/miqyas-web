import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import {
  FieldLabel,
  MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  SelectField,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'

const WORKFLOW_TYPE_OPTIONS = [
  { value: 'result_publication', label: 'نشر نتيجة', resourceType: 'assessment_result' },
  { value: 'exam_publication', label: 'نشر امتحان', resourceType: 'exam' },
]

const EMPTY_FORM = {
  workflowType: 'result_publication',
  resourceType: 'assessment_result',
  resourceId: '',
}

export default function CreateApprovalWorkflowModal({
  isOpen,
  onClose,
  onSubmit,
  exams = [],
  completedSessions = [],
  isSubmitting = false,
}) {
  const formId = useId()
  const [form, setForm] = useState(EMPTY_FORM)
  const [fieldError, setFieldError] = useState('')

  useEffect(() => {
    if (isOpen) {
      setForm(EMPTY_FORM)
      setFieldError('')
    }
  }, [isOpen])

  const isResultPublication = form.workflowType === 'result_publication'

  const handleWorkflowTypeChange = (event) => {
    const workflowType = event.target.value
    const option = WORKFLOW_TYPE_OPTIONS.find((item) => item.value === workflowType)
    setForm({
      workflowType,
      resourceType: option?.resourceType ?? 'exam',
      resourceId: '',
    })
    setFieldError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!form.resourceId) {
      setFieldError(isResultPublication ? 'اختاري جلسة مكتملة.' : 'اختاري امتحاناً مرتبطاً بالطلب.')
      return
    }

    try {
      await onSubmit?.(form)
      onClose?.()
    } catch {
      // Parent surfaces error.
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      showCloseButton={false}
      size="md"
      className={cn(MODAL_CLASS_NAME, 'max-w-[480px]')}
      contentClassName="!flex-none overflow-visible p-0"
    >
      <div dir="rtl" className="flex flex-col">
        <ModalHeader
          title="إنشاء طلب سير عمل"
          description="resource_type و resource_id و workflow_type حسب الـ API."
          onClose={onClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col">
          <div className="flex flex-col gap-2 px-2.5 py-2">
            <div>
              <FieldLabel htmlFor={`${formId}-workflowType`} required>
                نوع سير العمل
              </FieldLabel>
              <SelectField
                id={`${formId}-workflowType`}
                value={form.workflowType}
                onChange={handleWorkflowTypeChange}
              >
                {WORKFLOW_TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </SelectField>
            </div>

            {isResultPublication ? (
              <div>
                <FieldLabel htmlFor={`${formId}-resourceId`} required>
                  الجلسة المكتملة
                </FieldLabel>
                <SelectField
                  id={`${formId}-resourceId`}
                  value={form.resourceId}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, resourceId: event.target.value }))
                  }
                >
                  <option value="">اختر جلسة...</option>
                  {completedSessions.map((session) => (
                    <option key={session.id} value={session.id}>
                      {session.userName} — {session.assessmentName}
                    </option>
                  ))}
                </SelectField>
                {completedSessions.length === 0 ? (
                  <p className="mt-1 text-[11px] text-[#94A3B8]">
                    لا توجد جلسات مكتملة. يُستخدم معرّف النتيجة (assessment_result) عند الإنشاء.
                  </p>
                ) : (
                  <p className="mt-1 text-[11px] text-[#94A3B8]">
                    سيتم جلب معرّف النتيجة من الجلسة قبل إنشاء الطلب.
                  </p>
                )}
              </div>
            ) : (
              <div>
                <FieldLabel htmlFor={`${formId}-resourceId`} required>
                  الامتحان
                </FieldLabel>
                <SelectField
                  id={`${formId}-resourceId`}
                  value={form.resourceId}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, resourceId: event.target.value }))
                  }
                >
                  <option value="">اختر امتحاناً...</option>
                  {exams.map((exam) => (
                    <option key={exam.id} value={exam.id}>
                      {exam.name} ({exam.code})
                    </option>
                  ))}
                </SelectField>
                {exams.length === 0 ? (
                  <p className="mt-1 text-[11px] text-[#94A3B8]">
                    لا توجد امتحانات محملة. أنشئي امتحاناً أولاً من صفحة الامتحانات.
                  </p>
                ) : null}
              </div>
            )}

            {fieldError ? (
              <p className="text-[12px] text-[#B91C1C]">{fieldError}</p>
            ) : null}
          </div>

          <ModalFooter>
            <button
              type="submit"
              disabled={isSubmitting}
              className={primaryButtonClassName}
            >
              {isSubmitting ? 'جاري الإنشاء...' : 'إنشاء الطلب'}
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
        </form>
      </div>
    </Modal>
  )
}
