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
import { ChartIcon, SaveIcon } from '../icons.jsx'

const INITIAL_FORM = {
  difficultyIndex: '0.5',
  discriminationIndex: '0.5',
  sampleSize: '10',
  correctCount: '5',
}

export default function PsychometricsModal({
  isOpen,
  onClose,
  onSubmit,
  question = null,
  isSubmitting = false,
}) {
  const formId = useId()
  const [form, setForm] = useState(INITIAL_FORM)
  const [fieldError, setFieldError] = useState('')

  useEffect(() => {
    if (isOpen) {
      setForm(INITIAL_FORM)
      setFieldError('')
    }
  }, [isOpen])

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setFieldError('')
  }

  const handleClose = () => {
    setForm(INITIAL_FORM)
    setFieldError('')
    onClose()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const difficultyIndex = Number(form.difficultyIndex)
    const discriminationIndex = Number(form.discriminationIndex)
    const sampleSize = Number(form.sampleSize)
    const correctCount = Number(form.correctCount)

    if (
      ![difficultyIndex, discriminationIndex, sampleSize, correctCount].every((value) =>
        Number.isFinite(value),
      )
    ) {
      setFieldError('يرجى إدخال قيم رقمية صحيحة.')
      return
    }

    try {
      await onSubmit?.(question, {
        difficultyIndex,
        discriminationIndex,
        sampleSize,
        correctCount,
      })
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
          icon={ChartIcon}
          title="تفعيل القياس النفسي"
          description="إجباري لأي سؤال جديد. بدون هذه القيم السؤال لا يُختار في الجلسات."
          onClose={handleClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col">
          <div className="mx-2.5 mt-2 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-3 py-2 text-[12px] leading-5 text-[#92400E]">
            القيم الافتراضية كافية للتيست. بدون هالخطوة الامتحان يبدأ و`session_item_id` يبقى فارغ.
          </div>

          {fieldError ? (
            <div className="mx-2.5 mt-2 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
              {fieldError}
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-1.5 px-2.5 py-1.5 md:grid-cols-2">
            <div>
              <FieldLabel htmlFor={`${formId}-difficulty`} required>
                difficulty_index
              </FieldLabel>
              <TextField
                id={`${formId}-difficulty`}
                type="number"
                min="0"
                max="1"
                step="0.01"
                value={form.difficultyIndex}
                onChange={updateField('difficultyIndex')}
                dir="ltr"
                className="text-start"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-discrimination`} required>
                discrimination_index
              </FieldLabel>
              <TextField
                id={`${formId}-discrimination`}
                type="number"
                min="0"
                max="1"
                step="0.01"
                value={form.discriminationIndex}
                onChange={updateField('discriminationIndex')}
                dir="ltr"
                className="text-start"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-sample`} required>
                sample_size
              </FieldLabel>
              <TextField
                id={`${formId}-sample`}
                type="number"
                min="1"
                step="1"
                value={form.sampleSize}
                onChange={updateField('sampleSize')}
                dir="ltr"
                className="text-start"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-correct`} required>
                correct_count
              </FieldLabel>
              <TextField
                id={`${formId}-correct`}
                type="number"
                min="0"
                step="1"
                value={form.correctCount}
                onChange={updateField('correctCount')}
                dir="ltr"
                className="text-start"
                required
              />
            </div>
          </div>

          <ModalFooter>
            <button type="submit" disabled={isSubmitting} className={primaryButtonClassName}>
              <span>{isSubmitting ? 'جاري الحفظ...' : 'حفظ القياس'}</span>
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
