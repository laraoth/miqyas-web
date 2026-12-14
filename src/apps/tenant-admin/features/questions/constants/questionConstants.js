export const QUESTION_TYPE_OPTIONS = [
  { value: 'all', label: 'كل الأنواع' },
  { value: 'mcq', label: 'متعدد الخيارات' },
  { value: 'short_answer', label: 'إجابة قصيرة' },
]

export const QUESTION_TYPE_FORM_OPTIONS = QUESTION_TYPE_OPTIONS.filter(
  (option) => option.value !== 'all',
)

export const DIFFICULTY_LEVEL_OPTIONS = [
  { value: 'all', label: 'كل المستويات' },
  { value: '1', label: 'مستوى 1' },
  { value: '2', label: 'مستوى 2' },
  { value: '3', label: 'مستوى 3' },
  { value: '4', label: 'مستوى 4' },
  { value: '5', label: 'مستوى 5' },
]

export const DIFFICULTY_LEVEL_FORM_OPTIONS = DIFFICULTY_LEVEL_OPTIONS.filter(
  (option) => option.value !== 'all',
)

export const BLOOM_LEVEL_OPTIONS = [
  { value: 1, label: 'تذكر' },
  { value: 2, label: 'فهم' },
  { value: 3, label: 'تطبيق' },
  { value: 4, label: 'تحليل' },
  { value: 5, label: 'تقييم' },
  { value: 6, label: 'ابتكار' },
]

export const MATCH_MODE_OPTIONS = [
  { value: 'case_insensitive', label: 'بدون تمييز حالة الأحرف' },
  { value: 'exact', label: 'مطابقة تامة' },
]

export const EMPTY_MCQ = {
  options: { A: '', B: '', C: '', D: '' },
  correctAnswer: 'A',
}

export const EMPTY_SHORT_ANSWER = {
  acceptedAnswers: [''],
  matchMode: 'case_insensitive',
}

/** Default calibration so a new question can be selected in exam sessions. */
export const BOOTSTRAP_PSYCHOMETRICS = {
  difficultyIndex: 0.5,
  discriminationIndex: 0.5,
  sampleSize: 10,
  correctCount: 5,
}

export function getQuestionTypeLabel(type) {
  return (
    QUESTION_TYPE_FORM_OPTIONS.find((option) => option.value === type)?.label ?? type
  )
}

export function getDifficultyLevelLabel(level) {
  return (
    DIFFICULTY_LEVEL_FORM_OPTIONS.find((option) => Number(option.value) === Number(level))
      ?.label ?? `مستوى ${level}`
  )
}

export function getBloomLevelLabel(level) {
  return BLOOM_LEVEL_OPTIONS.find((option) => option.value === Number(level))?.label ?? level
}
