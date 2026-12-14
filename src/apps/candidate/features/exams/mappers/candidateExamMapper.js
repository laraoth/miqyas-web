import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'

const STATUS_LABELS = {
  published: 'منشور',
  draft: 'مسودة',
  archived: 'مؤرشف',
}

const TYPE_LABELS = {
  certification: 'شهادة',
  diagnostic: 'تشخيصي',
  formative: 'تكويني',
  summative: 'ختامي',
}

const MODE_LABELS = {
  online: 'أونلاين',
  offline: 'حضوري',
  hybrid: 'هجين',
}

export function getApiErrorMessage(error, fallback = 'تعذر تحميل التقييمات المتاحة.') {
  return resolveApiErrorMessage(error, fallback)
}

export function mapCandidateExam(exam, raw = null) {
  if (!exam) return null

  const security = raw?.security_protocols ?? {}
  const statusLabel = STATUS_LABELS[exam.status] ?? exam.status ?? '—'
  const typeLabel = TYPE_LABELS[exam.type] ?? exam.type
  const modeLabel = MODE_LABELS[exam.assessmentMode] ?? exam.assessmentMode

  return {
    id: exam.id,
    title: exam.name ?? '—',
    code: exam.code ?? '—',
    description: exam.description || 'لا يوجد وصف متاح.',
    longDescription: exam.description || 'لا يوجد وصف متاح.',
    status: exam.status ?? 'draft',
    statusLabel,
    badges: [statusLabel, typeLabel, modeLabel].filter(
      (value) => value && value !== '—',
    ),
    durationMinutes: Number(exam.durationMinutes) || 0,
    questionsCount: Number(exam.totalQuestions) || 0,
    difficulty: Number(exam.difficultyTierLevel) || 0,
    passMark: Number(exam.passMarkPercentage) || 0,
    adaptive: Boolean(exam.isAdaptive),
    randomized: Boolean(exam.isRandomized),
    rules: [
      {
        key: 'review',
        label: 'مراجعة بعد الإرسال',
        enabled: Boolean(exam.allowReviewAfterSubmit),
      },
      {
        key: 'flag',
        label: 'وضع علامة للمراجعة',
        enabled: Boolean(exam.allowFlaggingForReview),
      },
      {
        key: 'timer',
        label: 'إظهار المؤقّت',
        enabled: Boolean(exam.timerVisibleToCandidate),
      },
      {
        key: 'answers',
        label: 'إظهار الإجابات الصحيحة',
        enabled: Boolean(exam.showCorrectAnswersAfter),
      },
    ],
    webcamRequired: Boolean(security.webcam_required),
    lockdownBrowser: Boolean(security.lockdown_browser),
    isPublished: Boolean(exam.isPublished || exam.status === 'published'),
    publishedAt: exam.publishedAt ?? '—',
    updatedAt: exam.updatedAt ?? '—',
    proctorsAvailable: 0,
  }
}

export function mapCandidateExamList(exams) {
  return (Array.isArray(exams) ? exams : [])
    .map((exam) => mapCandidateExam(exam))
    .filter(Boolean)
}

/** Candidate UI focuses on published assessments. */
export function filterAvailableExams(exams) {
  return exams.filter((exam) => exam.isPublished || exam.status === 'published')
}
