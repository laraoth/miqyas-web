import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import {
  FieldLabel,
  MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'
import { UploadIcon } from '../icons.jsx'
import {
  downloadQuestionsBulkImportSample,
  resolveSampleCategoryCode,
} from '../../utils/bulkImportSample.js'

export default function BulkImportModal({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting = false,
  lastResult = null,
  categories = [],
}) {
  const formId = useId()
  const [file, setFile] = useState(null)
  const [fieldError, setFieldError] = useState('')

  useEffect(() => {
    if (isOpen) {
      setFile(null)
      setFieldError('')
    }
  }, [isOpen])

  const handleClose = () => {
    setFile(null)
    setFieldError('')
    onClose()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!file) {
      setFieldError('يرجى اختيار ملف CSV.')
      return
    }

    try {
      await onSubmit?.(file)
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
      className={cn(MODAL_CLASS_NAME, 'max-w-[480px]')}
      contentClassName="!flex-none overflow-visible p-0"
    >
      <div dir="rtl" className="flex flex-col">
        <ModalHeader
          icon={UploadIcon}
          title="استيراد أسئلة (CSV)"
          description="ارفع ملفاً وفق قالب bulk-import. الحد الأقصى 5MB."
          onClose={handleClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex flex-col">
          {fieldError ? (
            <div className="mx-2.5 mt-2 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
              {fieldError}
            </div>
          ) : null}

          <div className="flex flex-col gap-2 px-2.5 py-2">
            <div>
              <FieldLabel htmlFor={`${formId}-file`} required>
                ملف CSV
              </FieldLabel>
              <input
                id={`${formId}-file`}
                type="file"
                accept=".csv,.txt,text/csv,text/plain"
                onChange={(event) => {
                  setFile(event.target.files?.[0] ?? null)
                  setFieldError('')
                }}
                className="block w-full text-[12px] text-[#334155] file:me-2 file:rounded-lg file:border-0 file:bg-[#F1F5F9] file:px-2 file:py-1 file:text-[12px] file:font-semibold file:text-[#0F172A]"
              />
            </div>

            <p className="text-[11px] leading-4 text-[#64748B]" dir="ltr">
              category_code,question_title,question_type,question_text,stem,bloom_level,difficulty_level,choices_json,answer_json
            </p>

            <button
              type="button"
              onClick={() =>
                downloadQuestionsBulkImportSample(resolveSampleCategoryCode(categories))
              }
              className="self-start text-[12px] font-semibold text-[#0D9488] hover:underline"
            >
              تنزيل ملف تجريبي
            </button>

            {lastResult ? (
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[12px] text-[#334155]">
                <p>
                  النتيجة: ناجح {lastResult.successful} / إجمالي {lastResult.total} — فشل{' '}
                  {lastResult.failed}
                </p>
                {lastResult.errors?.length ? (
                  <ul className="mt-1 list-disc pe-4 text-[#B91C1C]">
                    {lastResult.errors.slice(0, 5).map((entry) => (
                      <li key={`${entry.row}-${entry.message}`}>
                        صف {entry.row}: {entry.message}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}
          </div>

          <ModalFooter>
            <button type="submit" disabled={isSubmitting} className={primaryButtonClassName}>
              <span>{isSubmitting ? 'جاري الاستيراد...' : 'استيراد'}</span>
              <UploadIcon className="shrink-0 text-white" />
            </button>
            <button
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              className={secondaryButtonClassName}
            >
              إغلاق
            </button>
          </ModalFooter>
        </form>
      </div>
    </Modal>
  )
}
