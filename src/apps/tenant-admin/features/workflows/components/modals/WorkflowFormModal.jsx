import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import {
  ACTION_OPTIONS,
  TRIGGER_OPTIONS,
  WORKFLOW_FORM_STATUS_OPTIONS,
} from '../../constants/workflowsData.js'
import {
  FieldLabel,
  MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  SelectField,
  TextAreaField,
  TextField,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'
import { PlusIcon, SaveIcon, WorkflowIcon } from '../icons.jsx'

const EMPTY_FORM = {
  name: '',
  description: '',
  trigger: 'exam_completed',
  actions: ['send_notification'],
  status: 'active',
}

function getInitialForm(workflow) {
  if (!workflow) return EMPTY_FORM

  return {
    name: workflow.name ?? '',
    description: workflow.description ?? '',
    trigger: workflow.trigger ?? 'exam_completed',
    actions: workflow.actions?.length ? [...workflow.actions] : ['send_notification'],
    status: workflow.status ?? 'active',
  }
}

function ActionsMultiSelect({ selected, onChange }) {
  const toggleAction = (value) => {
    onChange(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value],
    )
  }

  return (
    <div className="flex flex-col gap-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1.5">
      {ACTION_OPTIONS.map((option) => {
        const checked = selected.includes(option.value)

        return (
          <label
            key={option.value}
            className={cn(
              'flex cursor-pointer items-center gap-1.5 rounded-lg px-1.5 py-1 transition-colors',
              checked ? 'bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]' : 'hover:bg-white/60',
            )}
          >
            <input
              type="checkbox"
              checked={checked}
              onChange={() => toggleAction(option.value)}
              className="size-2 shrink-0 rounded border-[#CBD5E1] text-[#14B8A6] focus:ring-[#14B8A6]"
            />
            <span className="text-[12px] font-medium leading-4 text-[#334155]">
              {option.label}
            </span>
          </label>
        )
      })}
    </div>
  )
}

export default function WorkflowFormModal({
  isOpen,
  onClose,
  onSubmit,
  workflow = null,
  mode = 'create',
}) {
  const formId = useId()
  const isEdit = mode === 'edit'
  const [form, setForm] = useState(() => getInitialForm(workflow))

  useEffect(() => {
    if (isOpen) {
      setForm(getInitialForm(workflow))
    }
  }, [isOpen, workflow])

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleClose = () => {
    onClose()
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.actions.length) return

    onSubmit?.(workflow, form)
    handleClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      showCloseButton={false}
      size="md"
      className={cn(MODAL_CLASS_NAME, 'max-w-[460px]')}
      contentClassName="!flex-none overflow-visible p-0"
    >
      <div dir="rtl" className="flex flex-col">
        <ModalHeader
          icon={WorkflowIcon}
          title={isEdit ? 'تعديل سير العمل' : 'إنشاء سير عمل جديد'}
          description={
            isEdit
              ? 'تحديث إعدادات سير العمل والإجراءات المرتبطة.'
              : 'أتمتة عملية مرتبطة بحدث محدد.'
          }
          onClose={handleClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col">
          <div className="flex max-h-[420px] flex-col gap-1.5 overflow-y-auto px-2.5 py-1.5">
            <div>
              <FieldLabel htmlFor={`${formId}-name`} required>
                اسم سير العمل
              </FieldLabel>
              <TextField
                id={`${formId}-name`}
                icon={WorkflowIcon}
                value={form.name}
                onChange={updateField('name')}
                placeholder="مثال: نشر النتائج تلقائياً"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-description`} required>
                الوصف
              </FieldLabel>
              <TextAreaField
                id={`${formId}-description`}
                value={form.description}
                onChange={updateField('description')}
                placeholder="وصف مختصر لسير العمل..."
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-trigger`} required>
                Trigger Event
              </FieldLabel>
              <SelectField
                id={`${formId}-trigger`}
                value={form.trigger}
                onChange={updateField('trigger')}
                required
              >
                {TRIGGER_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </SelectField>
            </div>

            <div>
              <FieldLabel required>Actions</FieldLabel>
              <ActionsMultiSelect
                selected={form.actions}
                onChange={(actions) => setForm((current) => ({ ...current, actions }))}
              />
              {form.actions.length === 0 ? (
                <p className="mt-0.5 text-[11px] leading-4 text-[#EF4444]">
                  يجب اختيار إجراء واحد على الأقل
                </p>
              ) : null}
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-status`} required>
                الحالة
              </FieldLabel>
              <SelectField
                id={`${formId}-status`}
                value={form.status}
                onChange={updateField('status')}
                required
              >
                {WORKFLOW_FORM_STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </SelectField>
            </div>
          </div>

          <ModalFooter>
            <button
              type="submit"
              disabled={!form.actions.length}
              className={cn(
                primaryButtonClassName,
                !form.actions.length && 'cursor-not-allowed opacity-50',
              )}
            >
              <span>{isEdit ? 'حفظ التعديلات' : 'إنشاء سير العمل'}</span>
              {isEdit ? (
                <SaveIcon className="shrink-0 text-white" />
              ) : (
                <PlusIcon className="shrink-0 text-white" />
              )}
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
