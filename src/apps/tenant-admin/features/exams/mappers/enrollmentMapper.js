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

export function mapEnrollmentFromApi(item, usersById = {}) {
  const candidateUserId = item?.candidate_user_id ?? null
  const user = candidateUserId ? usersById[candidateUserId] : null

  return {
    id: item?.id ?? null,
    examId: item?.exam_id ?? null,
    candidateUserId,
    candidateName: user?.name ?? candidateUserId ?? '—',
    candidateEmail: user?.email ?? '',
    cohortId: item?.cohort_id ?? null,
    status: item?.enrollment_status ?? '—',
    enrollmentDate: formatDateTime(item?.enrollment_date),
    startWindowDate: item?.start_window_date ?? '',
    endWindowDate: item?.end_window_date ?? '',
    attemptsUsed: item?.attempts_used ?? 0,
    attemptsRemaining: item?.attempts_remaining ?? 0,
    maxAttemptsAllowed: item?.max_attempts_allowed ?? 0,
    canRetakeExam: Boolean(item?.can_retake_exam),
    enrollmentNotes: item?.enrollment_notes ?? '',
    createdAt: formatDateTime(item?.created_at),
  }
}

export function mapEnrollmentListFromApi(payload, users = []) {
  const usersById = Object.fromEntries(users.map((user) => [user.id, user]))
  const items = payload?.data ?? payload ?? []
  return (Array.isArray(items) ? items : [])
    .map((item) => mapEnrollmentFromApi(item, usersById))
    .filter((item) => item.id)
}

export function mapCreateEnrollmentFormToApi(form) {
  const payload = {
    candidate_user_id: form.candidateUserId,
    max_attempts_allowed: Number(form.maxAttemptsAllowed),
    enrollment_notes: form.enrollmentNotes?.trim() || '',
  }

  if (form.cohortId) {
    payload.cohort_id = form.cohortId
  }

  if (form.startWindowDate) {
    payload.start_window_date = form.startWindowDate
  }

  if (form.endWindowDate) {
    payload.end_window_date = form.endWindowDate
  }

  return payload
}

export function getEmptyEnrollmentForm() {
  const today = new Date()
  const nextYear = new Date(today)
  nextYear.setFullYear(today.getFullYear() + 1)

  const toInputDate = (date) => date.toISOString().slice(0, 10)

  return {
    candidateUserId: '',
    cohortId: '',
    startWindowDate: toInputDate(today),
    endWindowDate: toInputDate(nextYear),
    maxAttemptsAllowed: '3',
    enrollmentNotes: '',
  }
}
