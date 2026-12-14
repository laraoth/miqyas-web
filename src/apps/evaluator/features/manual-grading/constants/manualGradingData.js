import { EXAMS_DATA } from '../../exams/constants/examsData.js'

export const MANUAL_GRADING_TABS = [
  { key: 'pending', label: 'بانتظار التصحيح' },
  { key: 'completed', label: 'مكتملة' },
]

export const EVALUATION_STATUS_FILTER_OPTIONS = [
  { value: 'all', label: 'كل الحالات' },
  { value: 'pending', label: 'بانتظار التصحيح' },
  { value: 'in_review', label: 'قيد المراجعة' },
]

export const EXAM_FILTER_OPTIONS = [
  { value: 'all', label: 'كل الاختبارات' },
  ...EXAMS_DATA.map((exam) => ({
    value: exam.id,
    label: exam.name,
  })),
]

export const RUBRIC_OPTIONS = [
  { value: 'excellent', label: 'ممتاز — إجابة شاملة ودقيقة' },
  { value: 'good', label: 'جيد — إجابة صحيحة مع تفاصيل كافية' },
  { value: 'satisfactory', label: 'مقبول — إجابة أساسية صحيحة' },
  { value: 'needs_improvement', label: 'يحتاج تحسين — نقص في العمق أو الدقة' },
  { value: 'unsatisfactory', label: 'غير مقبول — إجابة غير كافية أو خاطئة' },
]

export const EMPTY_GRADING_FORM = {
  score: '',
  rubric: '',
  comments: '',
}

export function getTodayLabel() {
  return new Intl.DateTimeFormat('ar-SA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())
}

export function getRubricLabel(rubricValue) {
  return RUBRIC_OPTIONS.find((option) => option.value === rubricValue)?.label ?? '—'
}

export function getStatusLabel(status) {
  const labels = {
    pending: 'بانتظار التصحيح',
    pending_review: 'بانتظار التصحيح',
    in_review: 'قيد المراجعة',
  }
  return labels[status] ?? status
}

export function isGradedToday(gradedAt) {
  const today = getTodayLabel()
  return gradedAt === today || gradedAt.includes('18 يونيو 2026')
}

export function computeManualGradingStats(pendingEvaluations, completedEvaluations) {
  const gradedToday = completedEvaluations.filter((item) => isGradedToday(item.gradedAt)).length

  return [
    {
      key: 'pending',
      label: 'إجابات بانتظار التصحيح',
      value: String(pendingEvaluations.length),
      iconBg: 'bg-[#FEF2F2]',
      iconColor: 'text-[#DC2626]',
      icon: 'pending',
    },
    {
      key: 'graded-today',
      label: 'تم تصحيحها اليوم',
      value: String(gradedToday),
      iconBg: 'bg-[#F0FDFA]',
      iconColor: 'text-[#14B8A6]',
      icon: 'graded-today',
    },
    {
      key: 'avg-time',
      label: 'متوسط وقت التصحيح',
      value: '—',
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'avg-time',
    },
    {
      key: 'total-completed',
      label: 'إجمالي التقييمات المكتملة',
      value: String(completedEvaluations.length),
      iconBg: 'bg-[#F0FDF4]',
      iconColor: 'text-[#16A34A]',
      icon: 'total-completed',
    },
  ]
}

export function pendingMatchesFilters(evaluation, filters) {
  const query = filters.searchQuery.trim().toLowerCase()

  if (filters.examFilter !== 'all' && evaluation.examId !== filters.examFilter) {
    return false
  }

  if (filters.statusFilter !== 'all' && evaluation.status !== filters.statusFilter) {
    return false
  }

  if (!query) {
    return true
  }

  return (
    evaluation.candidateName.toLowerCase().includes(query) ||
    evaluation.examName.toLowerCase().includes(query) ||
    evaluation.questionText.toLowerCase().includes(query)
  )
}

export function completedMatchesFilters(evaluation, filters) {
  const query = filters.searchQuery.trim().toLowerCase()

  if (filters.examFilter !== 'all' && evaluation.examId !== filters.examFilter) {
    return false
  }

  if (!query) {
    return true
  }

  return (
    evaluation.candidateName.toLowerCase().includes(query) ||
    evaluation.examName.toLowerCase().includes(query) ||
    evaluation.evaluatorName.toLowerCase().includes(query)
  )
}

export function formatScore(score, maxScore) {
  return `${score} / ${maxScore}`
}
