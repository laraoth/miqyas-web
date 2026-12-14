export const EXAM_TYPE_OPTIONS = [
  { value: 'certification', label: 'شهادة' },
  { value: 'evaluation', label: 'تقييم' },
]

export const ASSESSMENT_MODE_OPTIONS = [
  { value: 'online', label: 'عبر الإنترنت' },
]

export const EXAM_STATUS_FILTER_OPTIONS = [
  { value: 'all', label: 'الكل' },
  { value: 'draft', label: 'مسودة' },
  { value: 'published', label: 'منشور' },
  { value: 'archived', label: 'مؤرشف' },
]

export const EXAM_STATUS_LABELS = {
  draft: 'مسودة',
  published: 'منشور',
  archived: 'مؤرشف',
}

export const ENROLLMENT_STATUS_LABELS = {
  active: 'نشط',
  completed: 'مكتمل',
  pending: 'قيد الانتظار',
  cancelled: 'ملغى',
  expired: 'منتهي',
}

export function getAssessmentModeLabel(mode) {
  return ASSESSMENT_MODE_OPTIONS.find((option) => option.value === mode)?.label ?? mode
}

export function getExamTypeLabel(type) {
  return EXAM_TYPE_OPTIONS.find((option) => option.value === type)?.label ?? type
}

export function getExamStatusLabel(status) {
  return EXAM_STATUS_LABELS[status] ?? status
}

export function getEnrollmentStatusLabel(status) {
  return ENROLLMENT_STATUS_LABELS[status] ?? status
}
