import { useEffect, useId, useState } from 'react'
import Modal from '@/common/components/Modal/Modal.jsx'
import { cn } from '@/common/utils/cn.js'
import { CATEGORIES_DATA } from '../../../categories/constants/categoriesData.js'
import {
  COMPETENCIES,
  DIFFICULTY_FORM_OPTIONS,
  EMPTY_ESSAY,
  EMPTY_MCQ,
  EMPTY_TRUE_FALSE,
  QUESTION_TYPE_FORM_OPTIONS,
  STATUS_OPTIONS,
} from '../../constants/questionBankData.js'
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
} from '../../../../../tenant-admin/features/users/components/modals/modalShared.jsx'
import { PlusIcon, QuestionBankIcon, SaveIcon, StarIcon, TagIcon } from '../icons.jsx'

const EMPTY_FORM = {
  text: '',
  type: 'mcq',
  categoryId: '',
  competencyId: '',
  difficulty: 'medium',
  status: 'draft',
  mcq: { ...EMPTY_MCQ, options: { ...EMPTY_MCQ.options } },
  trueFalse: { ...EMPTY_TRUE_FALSE },
  essay: { ...EMPTY_ESSAY },
}

function getInitialForm(question) {
  if (!question) return EMPTY_FORM

  return {
    text: question.text ?? '',
    type: question.type ?? 'mcq',
    categoryId: question.categoryId ?? '',
    competencyId: question.competencyId ?? '',
    difficulty: question.difficulty ?? 'medium',
    status: question.status ?? 'draft',
    mcq: question.mcq ?? { ...EMPTY_MCQ, options: { ...EMPTY_MCQ.options } },
    trueFalse: question.trueFalse ?? { ...EMPTY_TRUE_FALSE },
    essay: question.essay ?? { ...EMPTY_ESSAY },
  }
}

export default function QuestionFormModal({
  isOpen,
  onClose,
  onSubmit,
  question = null,
  mode = 'create',
}) {
  const formId = useId()
  const isEdit = mode === 'edit'
  const [form, setForm] = useState(() => getInitialForm(question))

  useEffect(() => {
    if (isOpen) {
      setForm(getInitialForm(question))
    }
  }, [isOpen, question])

  const updateField = (field) => (event) => {
    const value = event.target.value
    setForm((current) => ({ ...current, [field]: value }))
  }

  const updateMcqOption = (key) => (event) => {
    const value = event.target.value
    setForm((current) => ({
      ...current,
      mcq: {
        ...current.mcq,
        options: { ...current.mcq.options, [key]: value },
      },
    }))
  }

  const updateNestedField = (section, field) => (event) => {
    const value =
      event.target.type === 'checkbox'
        ? event.target.checked
        : event.target.value

    setForm((current) => ({
      ...current,
      [section]: { ...current[section], [field]: value },
    }))
  }

  const handleClose = () => {
    onClose()
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit?.(question, form)
    handleClose()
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
          icon={QuestionBankIcon}
          title={isEdit ? 'تعديل السؤال' : 'إضافة سؤال جديد'}
          description={
            isEdit
              ? 'تحديث بيانات السؤال وإعداداته.'
              : 'إنشاء سؤال جديد وربطه بالفئة والكفاءة.'
          }
          onClose={handleClose}
        />

        <form id={formId} onSubmit={handleSubmit} className="flex max-h-[70vh] flex-col">
          <div className="flex flex-col gap-1.5 overflow-y-auto px-2.5 py-1.5">
            <div>
              <FieldLabel htmlFor={`${formId}-text`} required>
                نص السؤال
              </FieldLabel>
              <TextAreaField
                id={`${formId}-text`}
                value={form.text}
                onChange={updateField('text')}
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
                  icon={QuestionBankIcon}
                  value={form.type}
                  onChange={updateField('type')}
                  required
                >
                  {QUESTION_TYPE_FORM_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </SelectField>
              </div>

              <div>
                <FieldLabel htmlFor={`${formId}-difficulty`} required>
                  مستوى الصعوبة
                </FieldLabel>
                <SelectField
                  id={`${formId}-difficulty`}
                  icon={StarIcon}
                  value={form.difficulty}
                  onChange={updateField('difficulty')}
                  required
                >
                  {DIFFICULTY_FORM_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </SelectField>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor={`${formId}-category`} required>
                  الفئة
                </FieldLabel>
                <SelectField
                  id={`${formId}-category`}
                  icon={TagIcon}
                  value={form.categoryId}
                  onChange={updateField('categoryId')}
                  required
                >
                  <option value="">اختر الفئة...</option>
                  {CATEGORIES_DATA.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </SelectField>
              </div>

              <div>
                <FieldLabel htmlFor={`${formId}-competency`} required>
                  الكفاءة
                </FieldLabel>
                <SelectField
                  id={`${formId}-competency`}
                  icon={StarIcon}
                  value={form.competencyId}
                  onChange={updateField('competencyId')}
                  required
                >
                  <option value="">اختر الكفاءة...</option>
                  {COMPETENCIES.map((competency) => (
                    <option key={competency.id} value={competency.id}>
                      {competency.name}
                    </option>
                  ))}
                </SelectField>
              </div>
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
                {STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </SelectField>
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

            {form.type === 'true_false' ? (
              <div>
                <FieldLabel htmlFor={`${formId}-correct-value`} required>
                  الإجابة الصحيحة
                </FieldLabel>
                <SelectField
                  id={`${formId}-correct-value`}
                  value={String(form.trueFalse.correctValue)}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      trueFalse: {
                        correctValue: event.target.value === 'true',
                      },
                    }))
                  }
                  required
                >
                  <option value="true">صح</option>
                  <option value="false">خطأ</option>
                </SelectField>
              </div>
            ) : null}

            {form.type === 'essay' ? (
              <div className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
                <div>
                  <FieldLabel htmlFor={`${formId}-model-answer`}>
                    نموذج الإجابة
                  </FieldLabel>
                  <TextAreaField
                    id={`${formId}-model-answer`}
                    value={form.essay.modelAnswer}
                    onChange={updateNestedField('essay', 'modelAnswer')}
                    placeholder="نموذج إجابة مقترح للمقيّم..."
                    rows={2}
                  />
                </div>
                <div>
                  <FieldLabel htmlFor={`${formId}-evaluation-notes`}>
                    ملاحظات التقييم
                  </FieldLabel>
                  <TextAreaField
                    id={`${formId}-evaluation-notes`}
                    value={form.essay.evaluationNotes}
                    onChange={updateNestedField('essay', 'evaluationNotes')}
                    placeholder="إرشادات تقييم الإجابة المقالية..."
                    rows={2}
                  />
                </div>
              </div>
            ) : null}
          </div>

          <ModalFooter>
            <button type="submit" className={primaryButtonClassName}>
              <span>{isEdit ? 'حفظ التعديلات' : 'إنشاء السؤال'}</span>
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
