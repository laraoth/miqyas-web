export const ORGANIZATION_TYPE_OPTIONS = [
  { value: 'enterprise', label: 'شركة / مؤسسة' },
  { value: 'education', label: 'مؤسسة تعليمية' },
  { value: 'government', label: 'جهة حكومية' },
  { value: 'nonprofit', label: 'منظمة غير ربحية' },
]

export const ORGANIZATION_STATUS_OPTIONS = [
  { value: 'active', label: 'نشط' },
  { value: 'pending', label: 'قيد الانتظار' },
  { value: 'suspended', label: 'موقوف' },
]

export const FEATURE_FLAG_LABELS = {
  adaptive_exams: 'الاختبارات التكيفية',
  white_labeling: 'العلامة البيضاء',
  live_proctoring: 'المراقبة المباشرة',
}

const ORGANIZATION_TYPE_LABELS = Object.fromEntries(
  ORGANIZATION_TYPE_OPTIONS.map((option) => [option.value, option.label]),
)

export function getOrganizationTypeLabel(type) {
  return ORGANIZATION_TYPE_LABELS[type] ?? type ?? '—'
}
