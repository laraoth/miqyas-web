import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import {
  PENALTY_TYPE_OPTIONS,
  RULE_STATUS_OPTIONS,
  VIOLATION_TYPE_FORM_OPTIONS,
} from '../../constants/penaltiesData.js'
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
import { PlusIcon, SaveIcon, ScaleIcon } from '../icons.jsx'

const EMPTY_FORM = {
  name: '',
  violationType: 'tab_switch',
  penaltyType: 'warning',
  points: '0',
  description: '',
  status: 'active',
}

function getInitialForm(rule) {
  if (!rule) return EMPTY_FORM

  return {
    name: rule.name ?? '',
    violationType: rule.violationType ?? 'tab_switch',
    penaltyType: rule.penaltyType ?? 'warning',
    points: String(rule.points ?? 0),
    description: rule.description ?? '',
    status: rule.status ?? 'active',
  }
}

export default function RuleFormModal({
  isOpen,
  onClose,
  onSubmit,
  rule = null,
  mode = 'create',
  isSubmitting = false,
  apiError = '',
}) {
  const formId = useId()
  const isEdit = mode === 'edit'
  const [form, setForm] = useState(() => getInitialForm(rule))

  useEffect(() => {
    if (isOpen) {
      setForm(getInitialForm(rule))
    }
  }, [isOpen, rule])

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleClose = () => {
    onClose()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      await onSubmit?.(rule, {
        ...form,
        points: Number(form.points) || 0,
      })
      handleClose()
    } catch {
      // Parent handles apiError state.
    }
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
          icon={ScaleIcon}
          title={isEdit ? 'تعديل قاعدة العقوبة' : 'إنشاء قاعدة جديدة'}
          description={
            isEdit
              ? 'تحديث بيانات قاعدة العقوبة وإعداداتها.'
              : 'إضافة قاعدة عقوبة جديدة لأحداث المراقبة.'
          }
          onClose={handleClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col">
          {apiError ? (
            <div className="mx-2.5 mt-1.5 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-2 py-1.5 text-[12px] text-[#B91C1C]">
              {apiError}
            </div>
          ) : null}

          <div className="flex flex-col gap-1.5 px-2.5 py-1.5">
            <div>
              <FieldLabel htmlFor={`${formId}-name`} required>
                اسم القاعدة
              </FieldLabel>
              <TextField
                id={`${formId}-name`}
                icon={ScaleIcon}
                value={form.name}
                onChange={updateField('name')}
                placeholder="مثال: تبديل النافذة — إنذار أول"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-violation`} required>
                نوع المخالفة
              </FieldLabel>
              <SelectField
                id={`${formId}-violation`}
                value={form.violationType}
                onChange={updateField('violationType')}
                required
              >
                {VIOLATION_TYPE_FORM_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </SelectField>
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-penalty`} required>
                نوع العقوبة
              </FieldLabel>
              <SelectField
                id={`${formId}-penalty`}
                value={form.penaltyType}
                onChange={updateField('penaltyType')}
                required
              >
                {PENALTY_TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </SelectField>
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-points`} required>
                عدد النقاط
              </FieldLabel>
              <TextField
                id={`${formId}-points`}
                type="number"
                min="0"
                max="100"
                value={form.points}
                onChange={updateField('points')}
                dir="ltr"
                className="text-start"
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
                placeholder="وصف القاعدة وشروط تطبيقها..."
                required
              />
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
                {RULE_STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </SelectField>
            </div>
          </div>

          <ModalFooter>
            <button type="submit" disabled={isSubmitting} className={primaryButtonClassName}>
              <span>
                {isSubmitting
                  ? isEdit
                    ? 'جاري الحفظ...'
                    : 'جاري الإنشاء...'
                  : isEdit
                    ? 'حفظ التعديلات'
                    : 'إنشاء القاعدة'}
              </span>
              {isEdit ? (
                <SaveIcon className="shrink-0 text-white" />
              ) : (
                <PlusIcon className="shrink-0 text-white" />
              )}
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
        </form>
      </div>
    </Modal>
  )
}
