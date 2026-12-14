import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import {
  FieldLabel,
  MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  TextField,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'
import { PlusIcon, SaveIcon } from '../icons.jsx'

const INITIAL_FORM = {
  name: '',
  code: '',
  sequence: '1',
  questionsInSection: '1',
  timeLimitMinutes: '',
}

export default function CreateSectionModal({
  isOpen,
  onClose,
  onSubmit,
  nextSequence = 1,
  isSubmitting = false,
}) {
  const formId = useId()
  const [form, setForm] = useState(INITIAL_FORM)
  const [fieldError, setFieldError] = useState('')

  useEffect(() => {
    if (isOpen) {
      setForm({
        ...INITIAL_FORM,
        sequence: String(nextSequence || 1),
      })
      setFieldError('')
    }
  }, [isOpen, nextSequence])

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setFieldError('')
  }

  const handleClose = () => {
    setFieldError('')
    onClose()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!form.name.trim()) {
      setFieldError('اسم القسم مطلوب.')
      return
    }

    try {
      await onSubmit?.(form)
      handleClose()
    } catch {
      // Parent handles error.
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
          icon={PlusIcon}
          title="إضافة قسم للامتحان"
          description="القسم إجباري قبل أي جلسة امتحان."
          onClose={handleClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col">
          {fieldError ? (
            <div className="mx-2.5 mt-2 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
              {fieldError}
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-1.5 px-2.5 py-1.5 md:grid-cols-2">
            <div className="md:col-span-2">
              <FieldLabel htmlFor={`${formId}-name`} required>
                اسم القسم
              </FieldLabel>
              <TextField
                id={`${formId}-name`}
                value={form.name}
                onChange={updateField('name')}
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-code`}>كود القسم (اختياري)</FieldLabel>
              <TextField
                id={`${formId}-code`}
                value={form.code}
                onChange={updateField('code')}
                placeholder="SEC-1"
                dir="ltr"
                className="text-start"
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-sequence`} required>
                الترتيب
              </FieldLabel>
              <TextField
                id={`${formId}-sequence`}
                type="number"
                min="1"
                value={form.sequence}
                onChange={updateField('sequence')}
                dir="ltr"
                className="text-start"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-questions`} required>
                عدد الأسئلة في القسم
              </FieldLabel>
              <TextField
                id={`${formId}-questions`}
                type="number"
                min="1"
                value={form.questionsInSection}
                onChange={updateField('questionsInSection')}
                dir="ltr"
                className="text-start"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-time`}>الوقت بالدقائق (اختياري)</FieldLabel>
              <TextField
                id={`${formId}-time`}
                type="number"
                min="1"
                value={form.timeLimitMinutes}
                onChange={updateField('timeLimitMinutes')}
                dir="ltr"
                className="text-start"
              />
            </div>
          </div>

          <ModalFooter>
            <button type="submit" disabled={isSubmitting} className={primaryButtonClassName}>
              <span>{isSubmitting ? 'جاري الإنشاء...' : 'إنشاء القسم'}</span>
              <SaveIcon className="shrink-0 text-white" />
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
