import { CATEGORY_FILTER_OPTIONS, QUESTIONS_DATA } from '../../question-bank/constants/questionBankData.js'
import { COMPETENCY_OPTIONS } from '../../competencies/constants/competenciesData.js'

export const EXAM_STATUS_FILTER_OPTIONS = [
  { value: 'all', label: 'كل الحالات' },
  { value: 'published', label: 'منشور' },
  { value: 'draft', label: 'مسودة' },
]

export const EXAM_PUBLISH_STATUS_OPTIONS = [
  { value: 'draft', label: 'مسودة' },
  { value: 'published', label: 'منشور' },
]

export const CATEGORY_FILTER_OPTIONS_EXAMS = CATEGORY_FILTER_OPTIONS
export const COMPETENCY_FILTER_OPTIONS_EXAMS = [
  { value: 'all', label: 'كل الكفاءات' },
  ...COMPETENCY_OPTIONS.map((competency) => ({
    value: competency.id,
    label: competency.name,
  })),
]

export const WIZARD_STEPS = [
  { key: 1, label: 'المعلومات الأساسية' },
  { key: 2, label: 'اختيار الأسئلة' },
  { key: 3, label: 'مراجعة الكفاءات' },
  { key: 4, label: 'إعدادات النشر' },
]

export const EXAMS_DATA = [
  {
    id: 'exam-1',
    name: 'تقييم المخاطر التشغيلية',
    description: 'اختبار شامل لتقييم فهم المخاطر التشغيلية وإجراءات التخفيف في بيئة العمل.',
    duration: 45,
    passingScore: 70,
    status: 'published',
    questionIds: ['q-1', 'q-2', 'q-7'],
    createdAt: '10 فبراير 2026',
  },
  {
    id: 'exam-2',
    name: 'امتثال مكافحة غسل الأموال',
    description: 'يقيس معرفة المتقدمين بمتطلبات الامتثال وسياسات مكافحة غسل الأموال.',
    duration: 30,
    passingScore: 75,
    status: 'published',
    questionIds: ['q-2', 'q-8'],
    createdAt: '15 فبراير 2026',
  },
  {
    id: 'exam-3',
    name: 'القيادة الاستراتيجية والتواصل',
    description: 'يركز على مهارات القيادة الاستراتيجية والتواصل الفعّال في بيئة مؤسسية.',
    duration: 60,
    passingScore: 65,
    status: 'draft',
    questionIds: ['q-4', 'q-10', 'q-9'],
    createdAt: '1 يونيو 2026',
  },
  {
    id: 'exam-4',
    name: 'التحليل المالي والمخاطر',
    description: 'اختبار متقدم يجمع بين التحليل المالي وتقييم مخاطر الائتمان.',
    duration: 90,
    passingScore: 80,
    status: 'draft',
    questionIds: ['q-3'],
    createdAt: '5 يونيو 2026',
  },
  {
    id: 'exam-5',
    name: 'الوعي السيبراني والامتثال',
    description: 'يقيّم الوعي بالمخاطر السيبرانية ومتطلبات حماية البيانات.',
    duration: 40,
    passingScore: 70,
    status: 'published',
    questionIds: ['q-6', 'q-8'],
    createdAt: '8 يونيو 2026',
  },
  {
    id: 'exam-6',
    name: 'إدارة الفريق واتخاذ القرار',
    description: 'يركز على كفاءات إدارة الفريق واتخاذ القرار في المواقف الإدارية.',
    duration: 50,
    passingScore: 68,
    status: 'draft',
    questionIds: ['q-7', 'q-9'],
    createdAt: '12 يونيو 2026',
  },
]

export function createExamId() {
  return `exam-${Date.now().toString(36)}`
}

export function getTodayLabel() {
  return new Intl.DateTimeFormat('ar-SA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())
}

export function getStatusLabel(status) {
  return EXAM_PUBLISH_STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status
}

export function formatDuration(minutes) {
  return `${minutes} دقيقة`
}

export function getQuestionsByIds(questionIds, questions = QUESTIONS_DATA) {
  return questionIds
    .map((id) => questions.find((question) => question.id === id))
    .filter(Boolean)
}

export function deriveCompetencyIds(questionIds, questions = QUESTIONS_DATA) {
  const selected = getQuestionsByIds(questionIds, questions)
  return [...new Set(selected.map((question) => question.competencyId))]
}

export function deriveCategoryIds(questionIds, questions = QUESTIONS_DATA) {
  const selected = getQuestionsByIds(questionIds, questions)
  return [...new Set(selected.map((question) => question.categoryId))]
}

export function getCompetencyName(competencyId) {
  return COMPETENCY_OPTIONS.find((item) => item.id === competencyId)?.name ?? '—'
}

export function getCategoryName(categoryId) {
  return CATEGORY_FILTER_OPTIONS.find((item) => item.value === categoryId)?.label ?? '—'
}

export function isCreatedThisMonth(dateLabel) {
  const now = new Date()
  const monthYear = new Intl.DateTimeFormat('ar-SA', {
    month: 'long',
    year: 'numeric',
  }).format(now)

  return dateLabel.includes(monthYear.split(' ')[0]) || dateLabel.includes('يونيو 2026')
}

export function computeExamStats(exams, questions = QUESTIONS_DATA) {
  const published = exams.filter((exam) => exam.status === 'published').length
  const drafts = exams.filter((exam) => exam.status === 'draft').length

  const allQuestionIds = new Set(exams.flatMap((exam) => exam.questionIds))
  const allCompetencyIds = new Set(
    exams.flatMap((exam) => deriveCompetencyIds(exam.questionIds, questions)),
  )
  const createdThisMonth = exams.filter((exam) => isCreatedThisMonth(exam.createdAt)).length

  return [
    {
      key: 'total',
      label: 'إجمالي الاختبارات',
      value: String(exams.length),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'total',
    },
    {
      key: 'published',
      label: 'الاختبارات المنشورة',
      value: String(published),
      iconBg: 'bg-[#F0FDFA]',
      iconColor: 'text-[#14B8A6]',
      icon: 'published',
    },
    {
      key: 'drafts',
      label: 'المسودات',
      value: String(drafts),
      iconBg: 'bg-[#F1F5F9]',
      iconColor: 'text-[#64748B]',
      icon: 'drafts',
    },
    {
      key: 'questions',
      label: 'عدد الأسئلة المستخدمة',
      value: String(allQuestionIds.size),
      iconBg: 'bg-[#FAF5FF]',
      iconColor: 'text-[#9333EA]',
      icon: 'questions',
    },
    {
      key: 'competencies',
      label: 'الكفاءات المستخدمة',
      value: String(allCompetencyIds.size),
      iconBg: 'bg-[#FFF7ED]',
      iconColor: 'text-[#EA580C]',
      icon: 'competencies',
    },
    {
      key: 'month',
      label: 'الاختبارات المنشأة هذا الشهر',
      value: String(createdThisMonth),
      iconBg: 'bg-[#FEF3C7]',
      iconColor: 'text-[#B45309]',
      icon: 'month',
    },
  ]
}

export function examMatchesFilters(exam, filters, questions = QUESTIONS_DATA) {
  const query = filters.searchQuery.trim().toLowerCase()

  if (filters.statusFilter !== 'all' && exam.status !== filters.statusFilter) {
    return false
  }

  if (query && !exam.name.toLowerCase().includes(query) && !exam.description.toLowerCase().includes(query)) {
    return false
  }

  const examQuestions = getQuestionsByIds(exam.questionIds, questions)

  if (
    filters.categoryFilter !== 'all' &&
    !examQuestions.some((question) => question.categoryId === filters.categoryFilter)
  ) {
    return false
  }

  if (
    filters.competencyFilter !== 'all' &&
    !examQuestions.some((question) => question.competencyId === filters.competencyFilter)
  ) {
    return false
  }

  return true
}

export const EMPTY_WIZARD_FORM = {
  name: '',
  description: '',
  duration: '45',
  passingScore: '70',
  questionIds: [],
  status: 'draft',
}

export function getWizardFormFromExam(exam) {
  if (!exam) return EMPTY_WIZARD_FORM

  return {
    name: exam.name,
    description: exam.description,
    duration: String(exam.duration),
    passingScore: String(exam.passingScore),
    questionIds: [...exam.questionIds],
    status: exam.status,
  }
}

export function buildExamFromWizardForm(form, existingExam = null) {
  return {
    id: existingExam?.id ?? createExamId(),
    name: form.name,
    description: form.description,
    duration: Number(form.duration),
    passingScore: Number(form.passingScore),
    status: form.status,
    questionIds: [...form.questionIds],
    createdAt: existingExam?.createdAt ?? getTodayLabel(),
  }
}
