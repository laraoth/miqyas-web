import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'

export function getApiErrorMessage(error, fallback = 'تعذر تنفيذ طلب جلسة الاختبار.') {
  return resolveApiErrorMessage(error, fallback)
}

function formatDateTime(value) {
  if (!value) return null

  try {
    return (
      new Intl.DateTimeFormat('ar-SA', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date(value)) +
      ' — ' +
      new Intl.DateTimeFormat('ar-SA', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date(value))
    )
  } catch {
    return String(value)
  }
}

function formatTimeOnly(value) {
  if (!value) return '—'

  try {
    return new Intl.DateTimeFormat('ar-SA', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date(value))
  } catch {
    return String(value)
  }
}

function formatDuration(totalSeconds) {
  const seconds = Number(totalSeconds)
  if (!Number.isFinite(seconds) || seconds <= 0) return '—'

  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes} دقيقة`

  const hours = Math.floor(minutes / 60)
  const rem = minutes % 60
  return rem ? `${hours} ساعة ${rem} دقيقة` : `${hours} ساعة`
}

export function mapSessionStatusFromApi(state) {
  const raw = String(state ?? '').toLowerCase()

  if (raw === 'completed' || raw === 'complete') return 'completed'
  if (raw === 'terminated' || raw === 'terminate') return 'terminated'
  if (raw === 'paused' || raw === 'suspended' || raw === 'suspend') return 'suspended'
  if (raw === 'in_progress' || raw === 'active' || raw === 'resumed') return 'active'
  return raw || 'active'
}

function mapMonitoringStatusFromEvents(events) {
  const list = Array.isArray(events) ? events : []
  const hasHigh = list.some((event) => event.severity === 'high')
  if (hasHigh) return 'high_risk'
  const hasWarning = list.some((event) => event.severity === 'warning')
  if (hasWarning) return 'needs_review'
  return 'normal'
}

function mapSeverity(value) {
  const raw = String(value ?? 'info').toLowerCase()
  if (raw === 'critical' || raw === 'high' || raw === 'severe') return 'high'
  if (raw === 'warning' || raw === 'warn' || raw === 'medium') return 'warning'
  return 'info'
}

export function mapProctorEventFromApi(item, index = 0) {
  if (!item) return null

  const type =
    item.event_type ??
    item.type ??
    item.eventType ??
    item.category ??
    'unknown'

  const description =
    item.description ??
    item.message ??
    item.notes ??
    item.event_category ??
    item.category ??
    type

  return {
    id: item.id ?? item.event_id ?? `event-${index}`,
    type: String(type).toLowerCase(),
    description: String(description),
    time: formatTimeOnly(
      item.event_timestamp ?? item.timestamp ?? item.occurred_at ?? item.created_at,
    ),
    severity: mapSeverity(item.severity_level ?? item.severity ?? item.severityLevel),
    confidence: item.detection_confidence_score ?? item.confidence ?? null,
    screenshotUrl: item.screenshot_url ?? null,
    videoUrl: item.video_segment_url ?? null,
    raw: item,
  }
}

export function mapProctorEventListFromApi(payload) {
  const raw = payload?.data ?? payload ?? []
  const items = Array.isArray(raw)
    ? raw
    : Array.isArray(raw?.events)
      ? raw.events
      : Array.isArray(raw?.data)
        ? raw.data
        : []

  return items.map(mapProctorEventFromApi).filter(Boolean)
}

export function mapIngestProctorEventFormToApi(form) {
  const severity =
    form.severityLevel === 'high' ? 'critical' : form.severityLevel || 'info'

  const payload = {
    event_type: form.eventType,
    event_timestamp: form.eventTimestamp || new Date().toISOString(),
    severity_level: severity,
  }

  if (form.eventCategory) {
    payload.event_category = form.eventCategory
  }

  return payload
}

/**
 * Maps GET /exam-sessions/{id} into the Tenant Admin table/drawer shape.
 * Optional `events` enrich eventCount / monitoringStatus.
 * Optional `exam` / `user` enrich display labels.
 */
export function mapExamSessionAdminFromApi(payload, { events = [], exam = null, user = null } = {}) {
  const raw = payload?.data ?? payload ?? {}
  const timestamps = raw.timestamps ?? {}
  const mappedEvents = Array.isArray(events) ? events : mapProctorEventListFromApi(events)
  const candidateId = raw.candidate_id ?? raw.user_id ?? null
  const examId = raw.exam_id ?? null
  const startedAtRaw = timestamps.started_at ?? raw.started_at ?? null
  const endedAtRaw = timestamps.ended_at ?? raw.ended_at ?? null

  const composedUserName = [user?.firstName, user?.lastName].filter(Boolean).join(' ').trim()
  const userName =
    user?.name ||
    user?.fullName ||
    composedUserName ||
    raw.candidate_name ||
    (candidateId ? `مرشح ${String(candidateId).slice(0, 8)}` : 'مرشح غير معروف')

  const userEmail = user?.email ?? raw.candidate_email ?? '—'
  const assessmentName =
    exam?.name ||
    raw.exam_name ||
    (examId ? `امتحان ${String(examId).slice(0, 8)}` : '—')

  return {
    id: raw.session_id ?? raw.id ?? null,
    userId: candidateId,
    userName,
    userEmail,
    assessmentId: examId,
    assessmentName,
    startedAt: formatDateTime(startedAtRaw) ?? '—',
    endedAt: formatDateTime(endedAtRaw),
    duration: formatDuration(raw.total_session_duration_seconds),
    status: mapSessionStatusFromApi(raw.state),
    rawState: raw.state ?? null,
    eventCount: Number(raw.event_count ?? mappedEvents.length ?? 0),
    violationCount: Number(
      raw.violation_count ?? mappedEvents.filter((event) => event.severity === 'high').length ?? 0,
    ),
    monitoringStatus: mapMonitoringStatusFromEvents(mappedEvents),
    enrollmentId: raw.enrollment_id ?? null,
    versionLock: raw.version_lock ?? 0,
    respondedCount: raw.progress?.total_questions_responded ?? 0,
    raw,
  }
}

export function mapUiStatusToApiStatus(statusFilter) {
  if (statusFilter === 'active') return 'in_progress'
  if (statusFilter === 'completed') return 'completed'
  if (statusFilter === 'terminated') return 'terminated'
  return undefined
}

export function mapUiStatusToApiStatuses(statusFilter) {
  if (statusFilter === 'live') return ['in_progress', 'paused']
  const status = mapUiStatusToApiStatus(statusFilter)
  return status ? [status] : [undefined]
}

export function mapExamSessionListFromApi(payload, context = {}) {
  const items = payload?.data ?? payload ?? []
  const list = Array.isArray(items) ? items : []
  const meta = payload?.meta ?? {}
  const exams = context.exams ?? []
  const users = context.users ?? []

  return {
    items: list
      .map((item) => {
        const examId = item?.exam_id ?? item?.data?.exam_id
        const candidateId = item?.candidate_id ?? item?.data?.candidate_id
        return mapExamSessionAdminFromApi(item, {
          exam: exams.find((exam) => exam.id === examId) ?? null,
          user: users.find((user) => user.id === candidateId) ?? null,
        })
      })
      .filter((session) => session?.id),
    meta: {
      page: meta.current_page ?? 1,
      perPage: meta.per_page ?? list.length,
      total: meta.total ?? list.length,
      lastPage: meta.last_page ?? 1,
    },
  }
}
