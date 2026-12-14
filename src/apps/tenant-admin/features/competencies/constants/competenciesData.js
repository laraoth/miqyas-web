export const STATUS_FILTER_OPTIONS = [
  { value: 'all', label: 'الكل' },
  { value: 'active', label: 'نشطة' },
  { value: 'inactive', label: 'غير نشطة' },
]

export function getStatusLabel(status) {
  return STATUS_FILTER_OPTIONS.find((option) => option.value === status)?.label ?? status
}
