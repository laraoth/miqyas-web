export const USER_TYPE_OPTIONS = [
  { value: '', label: 'اختر نوع المستخدم...' },
  { value: 'tenant_admin', label: 'مدير النظام' },
  { value: 'evaluator', label: 'مقيّم' },
  { value: 'proctor', label: 'مراقب' },
  { value: 'examinee', label: 'متقدّم' },
]

export const USER_TYPE_FILTER_OPTIONS = [
  { value: 'all', label: 'كل الأنواع' },
  { value: 'tenant_admin', label: 'مدير النظام' },
  { value: 'evaluator', label: 'مقيّم' },
  { value: 'proctor', label: 'مراقب' },
  { value: 'examinee', label: 'متقدّم' },
]

export const USER_STATUS_FILTER_OPTIONS = [
  { value: 'all', label: 'كل الحالات' },
  { value: 'active', label: 'نشط' },
  { value: 'pending', label: 'معلق' },
  { value: 'inactive', label: 'غير نشط' },
]

export const USER_STATUS_LABELS = {
  active: 'نشط',
  pending: 'معلق',
  inactive: 'غير نشط',
}

const AVATAR_COLORS = [
  'bg-[#DBEAFE] text-[#2563EB]',
  'bg-[#CCFBF1] text-[#0D9488]',
  'bg-[#F3E8FF] text-[#9333EA]',
  'bg-[#FFEDD5] text-[#EA580C]',
]

export function getUserAvatarColor(index = 0) {
  return AVATAR_COLORS[index % AVATAR_COLORS.length]
}
