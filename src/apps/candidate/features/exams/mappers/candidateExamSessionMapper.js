import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'

function asNumber(value, fallback = 0) {
  const n = Number(value)
  return Number.isFinite(n) ? n : fallback
}

function mapChoice(choice, index = 0) {
  return {
    id: choice?.id ?? choice?.option_id ?? choice?.choice_id ?? null,
    text: choice?.option_text ?? choice?.text ?? choice?.label ?? `خيار ${index + 1}`,
    sequence: choice?.option_sequence ?? index + 1,
  }
}

function mapQuestionFields(question = {}, fallback = {}) {
  const choicesRaw =
    question.choices ??
    question.options ??
    fallback.choices ??
    fallback.options ??
    []

  const text =
    question.question_text ??
    question.prompt ??
    question.stem ??
    question.title ??
    fallback.question_text ??
    fallback.prompt ??
    null

  if (!text && !(Array.isArray(choicesRaw) && choicesRaw.length)) {
    return null
  }

  return {
    text: text || 'سؤال بدون نص',
    type: String(
      question.type ??
        question.question_type ??
        fallback.response_type ??
        fallback.type ??
        'mcq',
    ).toLowerCase(),
    title: question.title ?? fallback.title ?? '',
    choices: (Array.isArray(choicesRaw) ? choicesRaw : []).map(mapChoice),
    questionId: question.id ?? question.question_id ?? fallback.question_id ?? null,
    versionId:
      question.version_id ??
      question.question_version_id ??
      fallback.question_version_id ??
      fallback.version_id ??
      null,
    sessionItemId:
      question.session_item_id ??
      fallback.session_item_id ??
      null,
  }
}

function extractQuestionPayload(raw = {}) {
  const current = raw.current ?? {}
  const candidates = [
    current.question,
    current.item,
    current.payload,
    current.question_data,
    current.delivery,
    raw.question,
    raw.current_question,
    raw.current_item,
    raw.item,
    raw.data,
    raw,
  ].filter(Boolean)

  for (const candidate of candidates) {
    const question = candidate.question ?? candidate
    const mapped = mapQuestionFields(question, {
      ...candidate,
      question_version_id: current.question_version_id ?? candidate.question_version_id,
      session_item_id: current.session_item_id ?? candidate.session_item_id,
    })
    if (mapped) return mapped
  }

  return null
}

/** Maps GET /exam-sessions/{id}/current-question payload. */
export function mapCurrentQuestionFromApi(payload) {
  const raw = payload?.data ?? payload ?? {}
  return extractQuestionPayload(raw)
}

export function getApiErrorMessage(error, fallback = 'تعذر تنفيذ طلب جلسة الامتحان.') {
  return resolveApiErrorMessage(error, fallback)
}

export function mapExamSessionFromApi(payload) {
  const raw = payload?.data ?? payload ?? {}
  const current = raw.current ?? {}
  const progress = raw.progress ?? {}
  const timestamps = raw.timestamps ?? {}
  const question = extractQuestionPayload(raw)

  return {
    id: raw.session_id ?? raw.id ?? null,
    examId: raw.exam_id ?? null,
    candidateId: raw.candidate_id ?? null,
    enrollmentId: raw.enrollment_id ?? null,
    state: raw.state ?? 'unknown',
    versionLock: raw.version_lock ?? 0,
    sessionItemId: current.session_item_id ?? null,
    questionVersionId: current.question_version_id ?? null,
    sectionId: current.section_id ?? null,
    questionIndex: asNumber(current.question_index, 0),
    respondedCount: asNumber(progress.total_questions_responded, 0),
    flaggedCount: asNumber(progress.total_questions_flagged, 0),
    progressData: Array.isArray(progress.progress_data) ? progress.progress_data : [],
    startedAt: timestamps.started_at ?? null,
    resumedAt: timestamps.resumed_at ?? null,
    endedAt: timestamps.ended_at ?? null,
    lastHeartbeatAt: timestamps.last_heartbeat_at ?? null,
    totalDurationSeconds: raw.total_session_duration_seconds ?? null,
    question,
    hasCurrentItem: Boolean(current.session_item_id),
    raw,
  }
}

export function mapMcqResponseToApi({
  sessionItemId,
  selectedOptionIds,
  timeSpentSeconds,
  timeElapsedFromStartSeconds,
}) {
  return {
    session_item_id: sessionItemId,
    response_type: 'mcq',
    selected_options: selectedOptionIds,
    time_spent_seconds: Math.max(1, Math.floor(Number(timeSpentSeconds) || 1)),
    time_elapsed_from_start_seconds: Math.max(
      1,
      Math.floor(Number(timeElapsedFromStartSeconds) || 1),
    ),
  }
}

export function mapShortAnswerResponseToApi({
  sessionItemId,
  answerText,
  timeSpentSeconds,
  timeElapsedFromStartSeconds,
}) {
  return {
    session_item_id: sessionItemId,
    response_type: 'short_answer',
    response_text: answerText,
    time_spent_seconds: Math.max(1, Math.floor(Number(timeSpentSeconds) || 1)),
    time_elapsed_from_start_seconds: Math.max(
      1,
      Math.floor(Number(timeElapsedFromStartSeconds) || 1),
    ),
  }
}

export function secondsSince(isoDate) {
  if (!isoDate) return 1
  const started = new Date(isoDate).getTime()
  if (!Number.isFinite(started)) return 1
  return Math.max(1, Math.floor((Date.now() - started) / 1000))
}

export function formatRemaining(totalMinutes, startedAt) {
  const totalSeconds = Math.max(0, Math.floor(Number(totalMinutes) || 0) * 60)
  if (!totalSeconds) return '—'
  const elapsed = secondsSince(startedAt)
  const remaining = Math.max(0, totalSeconds - elapsed)
  const mins = Math.floor(remaining / 60)
  const secs = remaining % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

function formatResultDate(value) {
  if (!value) return null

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

function unwrapResult(payload) {
  return payload?.data ?? payload ?? {}
}

/**
 * Candidate-facing result. Scores are only exposed when publication_status is published.
 */
export function mapCandidateResultFromApi(payload, { sessionId } = {}) {
  const result = unwrapResult(payload)
  const summary = result.summary ?? {}
  const totals = summary.totals ?? {}
  const timestamps = result.timestamps ?? {}
  const metadata = result.metadata ?? {}
  const status = result.status ?? {}

  const publicationStatus = String(
    status.publication_status ?? metadata.publication?.publication_status ?? '',
  ).toLowerCase()
  const resultStatus = String(status.result_status ?? '').toLowerCase()
  const pendingEvaluations = asNumber(
    totals.pending_evaluations ?? metadata.pending_evaluations,
    0,
  )
  const isPublished = publicationStatus === 'published'
  const isFinal = Boolean(summary.is_final || resultStatus === 'final')

  return {
    sessionId: result.session_id ?? sessionId ?? null,
    examId: result.exam_id ?? null,
    examName: result.exam_name ?? null,
    isPublished,
    isFinal,
    pendingEvaluations,
    resultStatus: resultStatus || null,
    publicationStatus: publicationStatus || 'unpublished',
    publishedAt: formatResultDate(timestamps.published_at ?? metadata.publication?.published_at),
    calculatedAt: formatResultDate(timestamps.calculated_at ?? metadata.calculated_at),
    percentage: isPublished ? asNumber(summary.percentage ?? metadata.percentage, null) : null,
    rawScore: isPublished ? asNumber(summary.raw_score ?? metadata.raw_score, null) : null,
    maxScore: isPublished ? asNumber(summary.max_score ?? metadata.max_score, null) : null,
    gradeLetter: isPublished ? summary.grade_letter ?? metadata.grade_letter ?? '—' : null,
    isPassing: isPublished ? Boolean(summary.is_passing ?? metadata.is_passing) : null,
    breakdown: isPublished && Array.isArray(summary.breakdown) ? summary.breakdown : [],
    unavailable: false,
    calculating: false,
    unavailableReason: null,
  }
}

export function mapUnavailableCandidateResult(sessionId, extra = {}) {
  const calculating = Boolean(extra.calculating)
  return {
    sessionId,
    examId: null,
    examName: null,
    isPublished: false,
    isFinal: false,
    pendingEvaluations: 0,
    resultStatus: null,
    publicationStatus: 'unpublished',
    publishedAt: null,
    calculatedAt: null,
    percentage: null,
    rawScore: null,
    maxScore: null,
    gradeLetter: null,
    isPassing: null,
    breakdown: [],
    unavailable: true,
    calculating,
    unavailableReason: extra.unavailableReason ?? (calculating ? 'not_ready' : 'unpublished'),
  }
}
