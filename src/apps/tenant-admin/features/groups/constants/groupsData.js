export const GROUP_STATUS_OPTIONS = [
  { value: 'active', label: 'نشط' },
  { value: 'inactive', label: 'غير نشط' },
]

export const COHORT_TYPE_OPTIONS = [
  { value: 'training', label: 'تدريب' },
  { value: 'batch', label: 'دفعة' },
  { value: 'department', label: 'قسم' },
]

export function generateCohortCode(name) {
  const normalized = name
    .trim()
    .toUpperCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]/g, '')
    .slice(0, 24)

  return normalized || `COH-${Date.now()}`
}
