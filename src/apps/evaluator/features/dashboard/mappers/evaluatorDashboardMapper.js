import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'
import {
  DASHBOARD_STAT_CARDS,
  PUBLICATION_SEGMENT_META,
  RECENT_EXAMS_LIMIT,
} from '../constants/dashboardData.js'

export function getApiErrorMessage(error, fallback = 'تعذر تحميل لوحة التحكم.') {
  return resolveApiErrorMessage(error, fallback)
}

export function getEvaluatorDisplayName(user) {
  const composed = [user?.firstName, user?.lastName].filter(Boolean).join(' ').trim()
  const fullName = user?.name || user?.fullName || composed || ''

  if (fullName && !fullName.includes('@')) {
    return fullName
  }

  return user?.email && !user.email.includes('@') ? user.email : 'المقيّم'
}

export function getEvaluatorGreetingName(user) {
  const displayName = getEvaluatorDisplayName(user)
  if (displayName === 'المقيّم') return displayName
  return displayName.split(/\s+/)[0] || displayName
}

function formatCount(value) {
  const count = Number(value)
  if (!Number.isFinite(count)) return '0'
  return count.toLocaleString('en-US')
}

export function buildDashboardStats({
  totalCategories = 0,
  totalQuestions = 0,
  totalCompetencies = 0,
  totalExams = 0,
  pendingGrading = 0,
} = {}) {
  const values = {
    totalCategories,
    totalQuestions,
    totalCompetencies,
    totalExams,
    pendingGrading,
  }

  return DASHBOARD_STAT_CARDS.map((card) => ({
    ...card,
    value: formatCount(values[card.key] ?? 0),
  }))
}

export function mapRecentExams(exams = []) {
  return exams.slice(0, RECENT_EXAMS_LIMIT).map((exam) => ({
    id: exam.id,
    name: exam.name,
    status: exam.status || (exam.isPublished ? 'published' : 'draft'),
    questionCount: exam.totalQuestions ?? 0,
    publishedAt: exam.publishedAt || '—',
  }))
}

export function isPublishedStatus(payload) {
  const raw =
    payload?.publication_status ??
    payload?.status?.publication_status ??
    payload?.data?.publication_status ??
    ''

  return String(raw).toLowerCase() === 'published'
}

export function buildPublicationSegments({ published = 0, pending = 0 } = {}) {
  const values = { published, pending }

  return PUBLICATION_SEGMENT_META.map((segment) => ({
    ...segment,
    value: Number(values[segment.key] ?? 0),
  }))
}

export function sessionContext(session, exams, users) {
  const exam = exams.find((item) => item.id === session.assessmentId)
  const user = users.find((item) => item.id === session.userId)

  return {
    sessionId: session.id,
    examId: session.assessmentId ?? null,
    examName: exam?.name || session.assessmentName || null,
    candidateId: session.userId ?? null,
    candidateName: user?.name || session.userName || null,
    submittedAt: session.endedAt || session.startedAt || null,
  }
}
