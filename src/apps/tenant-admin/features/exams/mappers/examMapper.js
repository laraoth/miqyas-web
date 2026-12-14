import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'

function formatDateTime(value) {
  if (!value) return '—'

  try {
    return new Intl.DateTimeFormat('ar-SA', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(value))
  } catch {
    return value
  }
}

export function getApiErrorMessage(error, fallback = 'حدث خطأ غير متوقع. حاول مرة أخرى.') {
  return resolveApiErrorMessage(error, fallback)
}

export function mapExamFromApi(item) {
  if (!item) return null

  return {
    id: item.id,
    name: item.exam_name ?? '—',
    code: item.exam_code ?? '—',
    description: item.exam_description ?? '',
    type: item.exam_type ?? '—',
    assessmentMode: item.assessment_mode ?? '—',
    totalQuestions: item.total_questions ?? 0,
    durationMinutes: item.total_duration_minutes ?? 0,
    passMarkPercentage: item.pass_mark_percentage ?? 0,
    difficultyTierLevel: item.difficulty_tier_level ?? 0,
    isAdaptive: Boolean(item.is_adaptive_exam),
    isRandomized: Boolean(item.is_randomized),
    allowReviewAfterSubmit: Boolean(item.allow_review_after_submit),
    allowFlaggingForReview: Boolean(item.allow_flagging_for_review),
    timerVisibleToCandidate: Boolean(item.timer_visible_to_candidate),
    showCorrectAnswersAfter: Boolean(item.show_correct_answers_after),
    securityProtocols: item.security_protocols ?? null,
    examMetadata: item.exam_metadata ?? null,
    status: item.exam_status ?? 'draft',
    isPublished: Boolean(item.is_published),
    publishedAt: formatDateTime(item.published_at),
    archivedAt: item.archived_at ? formatDateTime(item.archived_at) : null,
    createdAt: formatDateTime(item.created_at),
    updatedAt: formatDateTime(item.updated_at),
    createdByUserId: item.created_by_user_id ?? null,
  }
}

export function mapExamListFromApi(payload) {
  const items = payload?.data ?? payload ?? []
  return (Array.isArray(items) ? items : []).map(mapExamFromApi).filter(Boolean)
}

export function mapExamFormToApi(form) {
  return {
    exam_name: form.name.trim(),
    exam_code: form.code.trim(),
    exam_description: form.description?.trim() || '',
    exam_type: form.type,
    assessment_mode: form.assessmentMode,
    total_questions: Number(form.totalQuestions),
    total_duration_minutes: Number(form.durationMinutes),
    pass_mark_percentage: Number(form.passMarkPercentage),
    difficulty_tier_level: Number(form.difficultyTierLevel),
    is_adaptive_exam: Boolean(form.isAdaptive),
    is_randomized: Boolean(form.isRandomized),
    allow_review_after_submit: Boolean(form.allowReviewAfterSubmit),
    allow_flagging_for_review: Boolean(form.allowFlaggingForReview),
    timer_visible_to_candidate: Boolean(form.timerVisibleToCandidate),
    show_correct_answers_after: Boolean(form.showCorrectAnswersAfter),
  }
}

export function mapExamToForm(exam) {
  if (!exam) return getEmptyExamForm()

  return {
    name: exam.name ?? '',
    code: exam.code ?? '',
    description: exam.description ?? '',
    type: exam.type ?? 'certification',
    assessmentMode: exam.assessmentMode ?? 'online',
    totalQuestions: String(exam.totalQuestions ?? ''),
    durationMinutes: String(exam.durationMinutes ?? ''),
    passMarkPercentage: String(exam.passMarkPercentage ?? ''),
    difficultyTierLevel: String(exam.difficultyTierLevel ?? ''),
    isAdaptive: exam.isAdaptive ?? false,
    isRandomized: exam.isRandomized ?? false,
    allowReviewAfterSubmit: exam.allowReviewAfterSubmit ?? false,
    allowFlaggingForReview: exam.allowFlaggingForReview ?? true,
    timerVisibleToCandidate: exam.timerVisibleToCandidate ?? true,
    showCorrectAnswersAfter: exam.showCorrectAnswersAfter ?? false,
  }
}

export function getEmptyExamForm() {
  return {
    name: '',
    code: '',
    description: '',
    type: 'certification',
    assessmentMode: 'online',
    totalQuestions: '',
    durationMinutes: '',
    passMarkPercentage: '60',
    difficultyTierLevel: '1',
    isAdaptive: false,
    isRandomized: false,
    allowReviewAfterSubmit: false,
    allowFlaggingForReview: true,
    timerVisibleToCandidate: true,
    showCorrectAnswersAfter: false,
  }
}

export function buildExamStats(exams) {
  const published = exams.filter((exam) => exam.status === 'published').length
  const draft = exams.filter((exam) => exam.status === 'draft').length
  const archived = exams.filter((exam) => exam.status === 'archived').length

  return [
    {
      key: 'total',
      label: 'إجمالي الامتحانات',
      value: String(exams.length),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'total',
    },
    {
      key: 'published',
      label: 'منشورة',
      value: String(published),
      iconBg: 'bg-[#F0FDFA]',
      iconColor: 'text-[#14B8A6]',
      icon: 'published',
    },
    {
      key: 'draft',
      label: 'مسودات',
      value: String(draft),
      iconBg: 'bg-[#FFF7ED]',
      iconColor: 'text-[#EA580C]',
      icon: 'draft',
    },
    {
      key: 'archived',
      label: 'مؤرشفة',
      value: String(archived),
      iconBg: 'bg-[#F1F5F9]',
      iconColor: 'text-[#64748B]',
      icon: 'archived',
    },
  ]
}
