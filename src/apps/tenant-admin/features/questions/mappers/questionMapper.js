import {
  EMPTY_MCQ,
  EMPTY_SHORT_ANSWER,
} from '../constants/questionConstants.js'
import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'

const OPTION_LETTERS = ['A', 'B', 'C', 'D']

function formatDateTime(value) {
  if (!value) return '—'

  try {
    return new Intl.DateTimeFormat('ar-SA', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(value))
  } catch {
    return value
  }
}

function mapMcqFromChoices(choices = [], correctAnswer = null) {
  const options = { A: '', B: '', C: '', D: '' }
  let correctLetter = 'A'

  const sorted = [...choices].sort(
    (left, right) => (left.option_sequence ?? 0) - (right.option_sequence ?? 0),
  )

  sorted.forEach((choice, index) => {
    const letter = OPTION_LETTERS[index]
    if (!letter) return

    options[letter] = choice.option_text ?? ''

    if (choice.is_correct) {
      correctLetter = letter
    }
  })

  if (correctAnswer?.correct && OPTION_LETTERS.includes(correctAnswer.correct)) {
    correctLetter = correctAnswer.correct
  }

  return { options, correctAnswer: correctLetter }
}

function mapShortAnswerFromApi(correctAnswer) {
  return {
    acceptedAnswers:
      Array.isArray(correctAnswer?.accepted) && correctAnswer.accepted.length > 0
        ? correctAnswer.accepted
        : [''],
    matchMode: correctAnswer?.match ?? 'case_insensitive',
  }
}

export function mapQuestionFromApi(item) {
  const type = item?.type ?? 'mcq'
  const approvalStatus = String(
    item?.approval_status ?? item?.version_approval_status ?? '',
  ).toLowerCase()

  return {
    id: item?.id ?? null,
    title: item?.title ?? '',
    questionText: item?.question_text ?? item?.title ?? '',
    stem: item?.stem ?? '',
    type,
    categoryId: item?.category_id ?? null,
    bloomLevel: item?.bloom_level ?? 1,
    difficultyLevel: item?.difficulty_level ?? 1,
    usageCount: item?.usage_count ?? 0,
    versionId: item?.version_id ?? item?.current_version_id ?? null,
    approvalStatus: approvalStatus || null,
    isApproved: approvalStatus === 'approved',
    choices: Array.isArray(item?.choices) ? item.choices : [],
    correctAnswer: item?.correct_answer ?? null,
    psychometrics: item?.psychometrics ?? null,
    isCalibrated: Boolean(
      item?.psychometrics?.is_calibrated === true ||
        String(item?.psychometrics?.calibration_status ?? '').toLowerCase() === 'calibrated',
    ),
    hasPsychometrics: Boolean(
      item?.psychometrics?.is_calibrated === true ||
        String(item?.psychometrics?.calibration_status ?? '').toLowerCase() === 'calibrated' ||
        (item?.psychometrics && Object.keys(item.psychometrics).length > 0),
    ),
    mcq: type === 'mcq' ? mapMcqFromChoices(item?.choices, item?.correct_answer) : { ...EMPTY_MCQ },
    shortAnswer:
      type === 'short_answer'
        ? mapShortAnswerFromApi(item?.correct_answer)
        : { ...EMPTY_SHORT_ANSWER },
    createdAt: formatDateTime(item?.created_at),
    updatedAt: formatDateTime(item?.updated_at),
  }
}

export function mapQuestionsListFromApi(payload) {
  const items = payload?.data ?? []
  const meta = payload?.meta ?? {}

  return {
    items: Array.isArray(items) ? items.map(mapQuestionFromApi) : [],
    meta: {
      currentPage: meta.current_page ?? 1,
      perPage: meta.per_page ?? items.length,
      total: meta.total ?? items.length,
      lastPage: meta.last_page ?? 1,
    },
  }
}

export function mapQuestionFormToApi(form) {
  const payload = {
    category_id: form.categoryId,
    title: form.title.trim(),
    type: form.type,
    question_text: form.questionText.trim(),
    stem: (form.stem || form.questionText).trim(),
    bloom_level: Number(form.bloomLevel) || 1,
    difficulty_level: Number(form.difficultyLevel) || 1,
  }

  if (form.type === 'mcq') {
    payload.choices = OPTION_LETTERS.map((letter, index) => ({
      option_text: form.mcq.options[letter]?.trim() ?? '',
      is_correct: form.mcq.correctAnswer === letter,
      option_sequence: index + 1,
    }))
  }

  if (form.type === 'short_answer') {
    payload.accepted_answers = (form.shortAnswer.acceptedAnswers ?? [])
      .map((answer) => answer.trim())
      .filter(Boolean)
    payload.match_mode = form.shortAnswer.matchMode || 'case_insensitive'
  }

  return payload
}

export function mapQuestionToForm(question) {
  if (!question) {
    return {
      title: '',
      questionText: '',
      stem: '',
      type: 'mcq',
      categoryId: '',
      bloomLevel: 1,
      difficultyLevel: 3,
      mcq: { ...EMPTY_MCQ, options: { ...EMPTY_MCQ.options } },
      shortAnswer: { ...EMPTY_SHORT_ANSWER, acceptedAnswers: [''] },
    }
  }

  return {
    title: question.title ?? '',
    questionText: question.questionText ?? '',
    stem: question.stem ?? '',
    type: question.type ?? 'mcq',
    categoryId: question.categoryId ?? '',
    bloomLevel: question.bloomLevel ?? 1,
    difficultyLevel: question.difficultyLevel ?? 3,
    mcq: question.mcq ?? { ...EMPTY_MCQ, options: { ...EMPTY_MCQ.options } },
    shortAnswer: question.shortAnswer ?? { ...EMPTY_SHORT_ANSWER, acceptedAnswers: [''] },
  }
}

export function buildQuestionStats(questions, meta = {}) {
  const mcq = questions.filter((question) => question.type === 'mcq').length
  const shortAnswer = questions.filter((question) => question.type === 'short_answer').length
  const categoriesUsed = new Set(questions.map((question) => question.categoryId).filter(Boolean))
    .size

  return [
    {
      key: 'total',
      label: 'إجمالي الأسئلة',
      value: String(meta.total ?? questions.length),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'total',
    },
    {
      key: 'mcq',
      label: 'متعدد الخيارات',
      value: String(mcq),
      iconBg: 'bg-[#F0FDFA]',
      iconColor: 'text-[#14B8A6]',
      icon: 'mcq',
    },
    {
      key: 'short_answer',
      label: 'إجابة قصيرة',
      value: String(shortAnswer),
      iconBg: 'bg-[#FAF5FF]',
      iconColor: 'text-[#9333EA]',
      icon: 'shortAnswer',
    },
    {
      key: 'categories',
      label: 'تصنيفات مستخدمة',
      value: String(categoriesUsed),
      iconBg: 'bg-[#FFF7ED]',
      iconColor: 'text-[#EA580C]',
      icon: 'categories',
    },
  ]
}

export function mapLinkCompetencyFormToApi(form) {
  return {
    competency_id: form.competencyId,
    weight_percentage: Number(form.weightPercentage) || 100,
    is_primary_competency: form.isPrimaryCompetency !== false,
  }
}

export function mapQuestionCompetencyFromApi(item) {
  return {
    weightId: item?.weight_id ?? null,
    questionId: item?.question_id ?? null,
    competencyId: item?.competency_id ?? null,
    weightPercentage: Number(item?.weight_percentage ?? 0),
    isPrimary: Boolean(item?.is_primary_competency),
    skillCategory: item?.skill_category ?? null,
  }
}

export function mapQuestionCompetencyListFromApi(payload) {
  const items = payload?.data ?? payload ?? []
  return Array.isArray(items) ? items.map(mapQuestionCompetencyFromApi) : []
}

export function mapPsychometricsFormToApi(form) {
  return {
    difficulty_index: Number(form.difficultyIndex),
    discrimination_index: Number(form.discriminationIndex),
    sample_size: Number(form.sampleSize) || 10,
    correct_count: Number(form.correctCount) || 5,
  }
}

export function mapBulkImportResultFromApi(payload) {
  const data = payload?.data ?? payload ?? {}

  return {
    importLogId: data.import_log_id ?? null,
    total: data.total ?? 0,
    successful: data.successful ?? 0,
    failed: data.failed ?? 0,
    errors: Array.isArray(data.errors) ? data.errors : [],
  }
}

export function getApiErrorMessage(error, fallback = 'حدث خطأ غير متوقع. حاول مرة أخرى.') {
  return resolveApiErrorMessage(error, fallback)
}
