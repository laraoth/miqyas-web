import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'

export function getApiErrorMessage(error, fallback = 'تعذر تنفيذ طلب التقييم.') {
  return resolveApiErrorMessage(error, fallback)
}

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
    return String(value)
  }
}

function unwrapList(payload) {
  const raw = payload?.data ?? payload ?? []
  if (Array.isArray(raw)) return raw
  if (Array.isArray(raw?.evaluations)) return raw.evaluations
  if (Array.isArray(raw?.data)) return raw.data
  if (Array.isArray(raw?.items)) return raw.items
  return []
}

function mapStatus(value) {
  const raw = String(value ?? '').toLowerCase()
  if (raw === 'pending_review' || raw === 'pending' || raw === 'manual_pending') {
    return 'pending'
  }
  if (raw === 'in_review' || raw === 'reviewing' || raw === 'secondary_review') {
    return 'in_review'
  }
  if (raw === 'scored' || raw === 'completed' || raw === 'final' || raw === 'graded') {
    return 'completed'
  }
  return raw || 'pending'
}

function extractAnswerText(item) {
  const metadata = item?.evaluation_metadata ?? item?.metadata ?? {}
  return (
    item?.candidate_answer ??
    item?.answer_text ??
    item?.response_text ??
    item?.submitted_answer ??
    item?.answer?.text ??
    item?.response?.answer_text ??
    item?.response?.text ??
    metadata.response_text ??
    metadata.candidate_answer ??
    metadata.answer_text ??
    null
  )
}

function extractQuestionText(item) {
  return (
    item?.question_text ??
    item?.question?.question_text ??
    item?.question?.prompt ??
    item?.prompt ??
    item?.stem ??
    null
  )
}

function extractComments(value) {
  if (!value) return ''
  if (typeof value === 'string') return value
  if (Array.isArray(value)) {
    return value
      .map((entry) => (typeof entry === 'string' ? entry : entry?.note ?? ''))
      .filter(Boolean)
      .join('\n')
  }
  if (typeof value === 'object') {
    return value.note ?? value.comment ?? value.text ?? ''
  }
  return String(value)
}

export function mapPendingEvaluationFromApi(item, context = {}) {
  if (!item) return null

  const sessionId = item.session_id ?? item.exam_session_id ?? context.sessionId ?? null
  const examId = item.exam_id ?? context.examId ?? null
  const candidateId = item.candidate_id ?? item.candidate_user_id ?? context.candidateId ?? null
  const metadata = item.evaluation_metadata ?? item.metadata ?? {}
  const maxScore = Number(
    item.max_score_possible ?? item.max_score ?? item.question?.max_score ?? 1,
  )
  const questionText = extractQuestionText(item)
  const answerText = extractAnswerText(item)

  return {
    id: item.evaluation_id ?? item.id ?? null,
    sessionId,
    sessionNumber: sessionId ? String(sessionId).slice(0, 8) : '—',
    examId,
    examName: context.examName ?? item.exam_name ?? (examId ? `امتحان ${String(examId).slice(0, 8)}` : '—'),
    candidateId,
    candidateName:
      context.candidateName ??
      item.candidate_name ??
      (candidateId ? `مرشح ${String(candidateId).slice(0, 8)}` : 'مرشح'),
    questionId: item.question_id ?? item.question?.id ?? null,
    questionVersionId: metadata.question_version_id ?? null,
    sessionItemId: metadata.session_item_id ?? null,
    questionType: metadata.question_type ?? item.question_type ?? null,
    questionText: questionText || '—',
    answerText: answerText || '',
    hasCandidateAnswer: Boolean(answerText),
    acceptedAnswers: [],
    submittedAt: formatDateTime(
      item.submitted_at ?? item.created_at ?? item.responded_at ?? context.submittedAt,
    ),
    status: mapStatus(item.evaluation_status ?? item.status),
    rawStatus: item.evaluation_status ?? item.status ?? null,
    maxScore: Number.isFinite(maxScore) && maxScore > 0 ? maxScore : 1,
    evaluationType: item.evaluation_type ?? item.type ?? null,
    raw: item,
  }
}

export function mapPendingEvaluationListFromApi(payload, context = {}) {
  return unwrapList(payload)
    .map((item) => mapPendingEvaluationFromApi(item, context))
    .filter((item) => item?.id)
}

export function mapScoreFormToApi(form, evaluation = {}) {
  const comments = String(form.comments ?? '').trim()
  const payload = {
    score_awarded: Number(form.score),
    max_score_possible: Number(evaluation.maxScore ?? 1),
  }

  if (comments) {
    payload.evaluator_comments = [comments]
  }

  if (form.rubric) {
    payload.rubric_criteria_json = { rubric: form.rubric }
  }

  return payload
}

export function mapCompletedEvaluationFromPending(evaluation, form, extra = {}) {
  return {
    ...evaluation,
    score: Number(form.score),
    maxScore: evaluation.maxScore,
    rubric: form.rubric || '',
    comments: String(form.comments ?? '').trim(),
    evaluatorName: extra.evaluatorName || 'المقيّم',
    gradedAt: extra.gradedAt || formatDateTime(new Date().toISOString()),
    status: 'completed',
  }
}
