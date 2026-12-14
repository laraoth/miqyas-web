import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import {
  EMPTY_WORKFLOW_FORM,
  RELATED_ENTITY_OPTIONS,
  WORKFLOW_TYPE_OPTIONS,
} from '../../constants/workflowsData.js'
import {
  FieldLabel,
  MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  SelectField,
  TextAreaField,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../../../tenant-admin/features/users/components/modals/modalShared.jsx'
import { PlusIcon, WorkflowIcon } from '../icons.jsx'

export default function CreateWorkflowModal({ isOpen, onClose, onSubmit }) {
  const formId = useId()
  const [form, setForm] = useState(EMPTY_WORKFLOW_FORM)

  useEffect(() => {
    if (isOpen) {
      setForm(EMPTY_WORKFLOW_FORM)
    }
  }, [isOpen])

  const relatedOptions = form.type ? RELATED_ENTITY_OPTIONS[form.type] ?? [] : []

  const updateField = (field) => (event) => {
    const value = event.target.value
    setForm((current) => {
      if (field === 'type') {
        return { ...current, type: value, relatedEntityId: '' }
      }
      return { ...current, [field]: value }
    })
  }

  const isValid = form.type && form.relatedEntityId && form.description.trim()

  const handleClose = () => {
    onClose()
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!isValid) return
    onSubmit?.(form)
    handleClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      showCloseButton={false}
      size="md"
      className={cn(MODAL_CLASS_NAME, 'max-w-[480px]')}
      contentClassName="!flex-none overflow-visible p-0"
    >
      <div dir="rtl" className="flex flex-col">
        <ModalHeader
          icon={WorkflowIcon}
          title="إنشاء طلب اعتماد"
          description="إنشاء طلب سير عمل جديد للمراجعة والموافقة."
          onClose={handleClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col">
          <div className="flex flex-col gap-1.5 px-2.5 py-2">
            <div>
              <FieldLabel htmlFor={`${formId}-type`} required>
                نوع سير العمل
              </FieldLabel>
              <SelectField
                id={`${formId}-type`}
                value={form.type}
                onChange={updateField('type')}
                required
              >
                <option value="">اختر النوع...</option>
                {WORKFLOW_TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </SelectField>
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-entity`} required>
                العنصر المرتبط
              </FieldLabel>
              <SelectField
                id={`${formId}-entity`}
                value={form.relatedEntityId}
                onChange={updateField('relatedEntityId')}
                required
                disabled={!form.type}
              >
                <option value="">
                  {form.type ? 'اختر العنصر المرتبط...' : 'اختر النوع أولاً'}
                </option>
                {relatedOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </SelectField>
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-description`} required>
                الوصف
              </FieldLabel>
              <TextAreaField
                id={`${formId}-description`}
                value={form.description}
                onChange={updateField('description')}
                placeholder="صف الغرض من طلب الاعتماد..."
                rows={3}
                required
              />
            </div>
          </div>

          <ModalFooter>
            <button
              type="submit"
              disabled={!isValid}
              className={cn(
                primaryButtonClassName,
                'gap-1',
                !isValid && 'cursor-not-allowed opacity-50',
              )}
            >
              <PlusIcon className="text-white" />
              إنشاء الطلب
            </button>
            <button type="button" onClick={handleClose} className={secondaryButtonClassName}>
              إلغاء
            </button>
          </ModalFooter>
        </form>
      </div>
    </Modal>
  )
}
