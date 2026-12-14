import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'

export function getApiErrorMessage(error, fallback = 'تعذر تنفيذ طلب النتيجة.') {
  return resolveApiErrorMessage(error, fallback)
}

function formatDateTime(value) {
  if (!value) return null

  try {
    return new Intl.DateTimeFormat('ar-SA', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(value))
  } catch {
    return String(value)
  }
}

function unwrap(payload) {
  return payload?.data ?? payload ?? {}
}

function asNumber(value, fallback = 0) {
  const n = Number(value)
  return Number.isFinite(n) ? n : fallback
}

export function mapPublicationUiStatus({ resultStatus, publicationStatus, pendingEvaluations }) {
  if (publicationStatus === 'published') return 'published'
  if (pendingEvaluations > 0 || resultStatus === 'provisional') return 'pending_grading'
  if (resultStatus === 'final' && publicationStatus === 'unpublished') return 'ready_to_publish'
  if (!resultStatus) return 'pending_calculation'
  return publicationStatus || 'pending_grading'
}

export function mapPendingSessionResult(context = {}) {
  const sessionId = context.sessionId ?? null
  const examId = context.examId ?? null
  const candidateId = context.candidateId ?? null

  return {
    id: sessionId,
    resultId: null,
    sessionNumber: sessionId ? String(sessionId).slice(0, 8) : '—',
    examId,
    examName: context.examName ?? (examId ? `امتحان ${String(examId).slice(0, 8)}` : '—'),
    candidateId,
    candidateName:
      context.candidateName ??
      (candidateId ? `مرشح ${String(candidateId).slice(0, 8)}` : 'مرشح'),
    submittedAt: context.submittedAt ?? '—',
    finalScore: null,
    maxScore: 100,
    rawScore: null,
    maxRawScore: 100,
    penalties: 0,
    scoreAfterPenalties: null,
    gradeLetter: '—',
    isPassing: false,
    isFinal: false,
    pendingEvaluations: 0,
    resultStatus: null,
    publicationStatus: 'pending_calculation',
    publicationStatusRaw: 'unpublished',
    workflowStatus: 'pending',
    publishedAt: null,
    publishedBy: '—',
    publishedByUserId: null,
    breakdown: [],
    canPublish: false,
    raw: { result: {}, status: {} },
  }
}

export function mapSessionResultFromApi(resultPayload, statusPayload = {}, context = {}) {
  const result = unwrap(resultPayload)
  const status = unwrap(statusPayload)
  const summary = result.summary ?? {}
  const totals = summary.totals ?? {}
  const timestamps = result.timestamps ?? {}
  const metadata = result.metadata ?? {}
  const publication = metadata.publication ?? {}

  const resultStatus = status.result_status ?? result.status?.result_status ?? null
  const publicationStatusRaw =
    status.publication_status ?? result.status?.publication_status ?? 'unpublished'
  const pendingEvaluations = asNumber(
    totals.pending_evaluations ?? metadata.pending_evaluations,
    0,
  )
  const publicationStatus = mapPublicationUiStatus({
    resultStatus,
    publicationStatus: publicationStatusRaw,
    pendingEvaluations,
  })

  const percentage = asNumber(summary.percentage ?? metadata.percentage, null)
  const rawScore = asNumber(summary.raw_score ?? metadata.raw_score, null)
  const maxScore = asNumber(summary.max_score ?? metadata.max_score, 100)
  const sessionId = result.session_id ?? status.session_id ?? context.sessionId ?? null
  const examId = result.exam_id ?? context.examId ?? null
  const candidateId = result.candidate_id ?? context.candidateId ?? null
  const publishedByUserId =
    publication.published_by_user_id ?? context.publishedByUserId ?? null

  return {
    id: sessionId,
    resultId: result.result_id ?? status.result_id ?? null,
    sessionNumber: sessionId ? String(sessionId).slice(0, 8) : '—',
    examId,
    examName: context.examName ?? result.exam_name ?? (examId ? `امتحان ${String(examId).slice(0, 8)}` : '—'),
    candidateId,
    candidateName:
      context.candidateName ??
      result.candidate_name ??
      (candidateId ? `مرشح ${String(candidateId).slice(0, 8)}` : 'مرشح'),
    submittedAt: formatDateTime(status.result_calculated_at ?? timestamps.calculated_at) ?? '—',
    finalScore: percentage,
    maxScore,
    rawScore,
    maxRawScore: maxScore,
    penalties: 0,
    scoreAfterPenalties: percentage,
    gradeLetter: summary.grade_letter ?? metadata.grade_letter ?? '—',
    isPassing: Boolean(summary.is_passing ?? metadata.is_passing),
    isFinal: Boolean(summary.is_final || resultStatus === 'final'),
    pendingEvaluations,
    resultStatus,
    publicationStatus,
    publicationStatusRaw,
    workflowStatus: publicationStatus === 'ready_to_publish' ? 'approved' : 'pending',
    publishedAt: formatDateTime(status.published_at ?? timestamps.published_at ?? publication.published_at),
    publishedBy: context.publishedByName ?? publishedByUserId ?? '—',
    publishedByUserId,
    breakdown: Array.isArray(summary.breakdown) ? summary.breakdown : [],
    canPublish: publicationStatus === 'ready_to_publish',
    raw: { result, status },
  }
}
