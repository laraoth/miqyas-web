import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import { mapQuestionToForm } from '../../mappers/questionMapper.js'
import {
  BLOOM_LEVEL_OPTIONS,
  DIFFICULTY_LEVEL_FORM_OPTIONS,
  MATCH_MODE_OPTIONS,
  QUESTION_TYPE_FORM_OPTIONS,
} from '../../constants/questionConstants.js'
import {
  FieldLabel,
  MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  SelectField,
  TextAreaField,
  TextField,
  inputClassName,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '../../../users/components/modals/modalShared.jsx'
import { PlusIcon, QuestionIcon, SaveIcon, StarIcon, TagIcon } from '../icons.jsx'

export default function QuestionFormModal({
  isOpen,
  onClose,
  onSubmit,
  question = null,
  categories = [],
  mode = 'create',
  isSubmitting = false,
}) {
  const formId = useId()
  const isEdit = mode === 'edit'
  const [form, setForm] = useState(() => mapQuestionToForm(question))

  useEffect(() => {
    if (isOpen) {
      setForm(mapQuestionToForm(question))
    }
  }, [isOpen, question])

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const updateMcqOption = (key) => (event) => {
    setForm((current) => ({
      ...current,
      mcq: {
        ...current.mcq,
        options: { ...current.mcq.options, [key]: event.target.value },
      },
    }))
  }

  const updateNestedField = (section, field) => (event) => {
    setForm((current) => ({
      ...current,
      [section]: { ...current[section], [field]: event.target.value },
    }))
  }

  const updateAcceptedAnswer = (index) => (event) => {
    const value = event.target.value
    setForm((current) => {
      const acceptedAnswers = [...current.shortAnswer.acceptedAnswers]
      acceptedAnswers[index] = value
      return {
        ...current,
        shortAnswer: { ...current.shortAnswer, acceptedAnswers },
      }
    })
  }

  const handleClose = () => {
    onClose()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      await onSubmit?.(question, form)
      handleClose()
    } catch {
      // Error handled by parent.
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      showCloseButton={false}
      size="md"
      className={cn(MODAL_CLASS_NAME, 'max-w-[520px]')}
      contentClassName="!flex-none overflow-visible p-0"
    >
      <div dir="rtl" className="flex flex-col">
        <ModalHeader
          icon={QuestionIcon}
          title={isEdit ? 'تعديل السؤال' : 'إضافة سؤال جديد'}
          description={
            isEdit ? 'تحديث بيانات السؤال وإعداداته.' : 'إنشاء سؤال جديد وربطه بتصنيف.'
          }
          onClose={handleClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex max-h-[70vh] flex-col">
          <div className="flex flex-col gap-1.5 overflow-y-auto px-2.5 py-1.5">
            <div>
              <FieldLabel htmlFor={`${formId}-title`} required>
                عنوان السؤال
              </FieldLabel>
              <TextField
                id={`${formId}-title`}
                icon={QuestionIcon}
                value={form.title}
                onChange={updateField('title')}
                placeholder="عنوان مختصر للسؤال"
                required
              />
            </div>

            <div>
              <FieldLabel htmlFor={`${formId}-question-text`} required>
                نص السؤال
              </FieldLabel>
              <TextAreaField
                id={`${formId}-question-text`}
                value={form.questionText}
                onChange={updateField('questionText')}
                placeholder="اكتب نص السؤال هنا..."
                rows={3}
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor={`${formId}-type`} required>
                  نوع السؤال
                </FieldLabel>
                <SelectField
                  id={`${formId}-type`}
                  icon={QuestionIcon}
                  value={form.type}
                  onChange={updateField('type')}
                  required
                  disabled={isEdit}
                >
                  {QUESTION_TYPE_FORM_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </SelectField>
              </div>

              <div>
                <FieldLabel htmlFor={`${formId}-category`} required>
                  التصنيف
                </FieldLabel>
                <SelectField
                  id={`${formId}-category`}
                  icon={TagIcon}
                  value={form.categoryId}
                  onChange={updateField('categoryId')}
                  required
                >
                  <option value="">اختر التصنيف...</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {`${'— '.repeat(category.depth)}${category.name}`}
                    </option>
                  ))}
                </SelectField>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor={`${formId}-difficulty`} required>
                  مستوى الصعوبة
                </FieldLabel>
                <SelectField
                  id={`${formId}-difficulty`}
                  icon={StarIcon}
                  value={String(form.difficultyLevel)}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      difficultyLevel: Number(event.target.value),
                    }))
                  }
                  required
                >
                  {DIFFICULTY_LEVEL_FORM_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </SelectField>
              </div>

              <div>
                <FieldLabel htmlFor={`${formId}-bloom`} required>
                  مستوى بلوم
                </FieldLabel>
                <SelectField
                  id={`${formId}-bloom`}
                  value={String(form.bloomLevel)}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      bloomLevel: Number(event.target.value),
                    }))
                  }
                  required
                >
                  {BLOOM_LEVEL_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </SelectField>
              </div>
            </div>

            {form.type === 'mcq' ? (
              <div className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
                <p className="text-[12px] font-semibold leading-4 text-[#0A192F]">
                  خيارات الإجابة
                </p>
                {['A', 'B', 'C', 'D'].map((key) => (
                  <div key={key}>
                    <FieldLabel htmlFor={`${formId}-option-${key}`} required>
                      الخيار {key}
                    </FieldLabel>
                    <TextField
                      id={`${formId}-option-${key}`}
                      value={form.mcq.options[key]}
                      onChange={updateMcqOption(key)}
                      placeholder={`نص الخيار ${key}`}
                      required
                    />
                  </div>
                ))}
                <div>
                  <FieldLabel htmlFor={`${formId}-correct`} required>
                    الإجابة الصحيحة
                  </FieldLabel>
                  <select
                    id={`${formId}-correct`}
                    value={form.mcq.correctAnswer}
                    onChange={updateNestedField('mcq', 'correctAnswer')}
                    className={cn(inputClassName, 'w-full rounded-lg border border-[#E2E8F0] px-1.5 py-1')}
                    dir="rtl"
                    required
                  >
                    {['A', 'B', 'C', 'D'].map((key) => (
                      <option key={key} value={key}>
                        الخيار {key}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ) : null}

            {form.type === 'short_answer' ? (
              <div className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
                <div>
                  <FieldLabel htmlFor={`${formId}-accepted-0`} required>
                    الإجابة المقبولة
                  </FieldLabel>
                  <TextField
                    id={`${formId}-accepted-0`}
                    value={form.shortAnswer.acceptedAnswers[0] ?? ''}
                    onChange={updateAcceptedAnswer(0)}
                    placeholder="الإجابة الصحيحة المتوقعة"
                    required
                  />
                </div>
                <div>
                  <FieldLabel htmlFor={`${formId}-match-mode`}>نمط المطابقة</FieldLabel>
                  <SelectField
                    id={`${formId}-match-mode`}
                    value={form.shortAnswer.matchMode}
                    onChange={updateNestedField('shortAnswer', 'matchMode')}
                  >
                    {MATCH_MODE_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </SelectField>
                </div>
              </div>
            ) : null}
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
                    : 'إنشاء السؤال'}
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
