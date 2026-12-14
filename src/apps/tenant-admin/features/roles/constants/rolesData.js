export const ROLE_CATEGORY_OPTIONS = [
  { value: 'examinee', label: 'ممتحن' },
  { value: 'evaluation', label: 'تقييم' },
  { value: 'administrative', label: 'إداري' },
  { value: 'supervisory', label: 'إشراف' },
]

export function getRoleCategoryLabel(category) {
  return (
    ROLE_CATEGORY_OPTIONS.find((option) => option.value === category)?.label ??
    category ??
    '—'
  )
}
