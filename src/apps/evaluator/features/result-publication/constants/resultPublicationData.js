import { EXAMS_DATA } from '../../exams/constants/examsData.js'

export const RESULT_PUBLICATION_TABS = [
  { key: 'ready', label: 'جاهزة للنشر' },
  { key: 'published', label: 'منشورة' },
]

export const PUBLICATION_STATUS_FILTER_OPTIONS = [
  { value: 'all', label: 'كل الحالات' },
  { value: 'ready_to_publish', label: 'جاهز للنشر' },
  { value: 'published', label: 'منشور' },
  { value: 'awaiting_approval', label: 'بانتظار الاعتماد' },
  { value: 'pending_grading', label: 'بانتظار التصحيح' },
  { value: 'pending_calculation', label: 'قيد الحساب' },
]

export const EXAM_FILTER_OPTIONS = [
  { value: 'all', label: 'كل الاختبارات' },
  ...EXAMS_DATA.map((exam) => ({
    value: exam.id,
    label: exam.name,
  })),
]

export const WORKFLOW_STATUS_OPTIONS = {
  approved: { label: 'معتمد', style: 'approved' },
  pending: { label: 'بانتظار الاعتماد', style: 'pending' },
  rejected: { label: 'مرفوض', style: 'rejected' },
}

export const PUBLICATION_STATUS_OPTIONS = {
  ready_to_publish: { label: 'جاهز للنشر', style: 'ready' },
  published: { label: 'منشور', style: 'published' },
  awaiting_approval: { label: 'بانتظار الاعتماد', style: 'awaiting' },
  pending_grading: { label: 'بانتظار التصحيح', style: 'grading' },
  pending_calculation: { label: 'قيد الحساب', style: 'awaiting' },
}

export function getTodayLabel() {
  return new Intl.DateTimeFormat('ar-SA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())
}

export function getWorkflowStatusLabel(status) {
  return WORKFLOW_STATUS_OPTIONS[status]?.label ?? status
}

export function getPublicationStatusLabel(status) {
  return PUBLICATION_STATUS_OPTIONS[status]?.label ?? status
}

export function formatScore(score, maxScore) {
  if (score === null || score === undefined) return '—'
  return `${score}%`
}

export function formatScoreDetail(score, maxScore) {
  if (score === null || score === undefined) return '—'
  return `${score} / ${maxScore}`
}

export function formatPenalties(penalties) {
  if (!penalties) return 'لا توجد عقوبات'
  return `-${penalties} نقطة`
}

export function canPublishSession(session) {
  return Boolean(session?.canPublish || session?.publicationStatus === 'ready_to_publish')
}

export function isPublishedToday(publishedAt) {
  const today = getTodayLabel()
  return publishedAt === today || publishedAt.includes('18 يونيو 2026')
}

export function computeResultPublicationStats(readySessions, publishedSessions) {
  const readyCount = readySessions.filter(
    (session) => session.publicationStatus === 'ready_to_publish',
  ).length
  const awaitingApproval = readySessions.filter(
    (session) => session.publicationStatus === 'awaiting_approval',
  ).length
  const pendingGrading = readySessions.filter(
    (session) => session.publicationStatus === 'pending_grading',
  ).length
  const publishedToday = publishedSessions.filter((session) =>
    isPublishedToday(session.publishedAt),
  ).length

  return [
    {
      key: 'ready',
      label: 'نتائج جاهزة للنشر',
      value: String(readyCount),
      iconBg: 'bg-[#F0FDFA]',
      iconColor: 'text-[#14B8A6]',
      icon: 'ready',
    },
    {
      key: 'published',
      label: 'نتائج منشورة',
      value: String(publishedSessions.length),
      iconBg: 'bg-[#F0FDF4]',
      iconColor: 'text-[#16A34A]',
      icon: 'published',
    },
    {
      key: 'awaiting-approval',
      label: 'بانتظار Workflow Approval',
      value: String(awaitingApproval),
      iconBg: 'bg-[#FEF3C7]',
      iconColor: 'text-[#B45309]',
      icon: 'awaiting',
    },
    {
      key: 'pending-grading',
      label: 'بانتظار التصحيح',
      value: String(pendingGrading),
      iconBg: 'bg-[#FEF2F2]',
      iconColor: 'text-[#DC2626]',
      icon: 'grading',
    },
    {
      key: 'published-today',
      label: 'تم نشرها اليوم',
      value: String(publishedToday),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'today',
    },
  ]
}

export function sessionMatchesFilters(session, filters) {
  const query = filters.searchQuery.trim().toLowerCase()

  if (filters.examFilter !== 'all' && session.examId !== filters.examFilter) {
    return false
  }

  if (
    filters.publicationStatusFilter !== 'all' &&
    session.publicationStatus !== filters.publicationStatusFilter
  ) {
    return false
  }

  if (!query) {
    return true
  }

  return (
    session.candidateName.toLowerCase().includes(query) ||
    session.examName.toLowerCase().includes(query) ||
    session.sessionNumber.toLowerCase().includes(query)
  )
}

