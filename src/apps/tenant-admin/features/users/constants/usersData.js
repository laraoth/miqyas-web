export const USERS_STATS = [
  {
    key: 'total',
    label: 'إجمالي المستخدمين',
    value: '1,284',
    iconBg: 'bg-[#EFF6FF]',
    iconColor: 'text-[#2563EB]',
    icon: 'users',
  },
  {
    key: 'active',
    label: 'المستخدمين\nالنشطين',
    value: '1,120',
    iconBg: 'bg-[#ECFDF5]',
    iconColor: 'text-[#059669]',
    icon: 'active',
  },
  {
    key: 'inactive',
    label: 'غير نشط',
    value: '124',
    iconBg: 'bg-[#FFF1F2]',
    iconColor: 'text-[#E11D48]',
    icon: 'inactive',
  },
  {
    key: 'pending',
    label: 'دعوات معلقة',
    value: '40',
    iconBg: 'bg-[#FFFBEB]',
    iconColor: 'text-[#D97706]',
    icon: 'pending',
  },
]

export const USER_ROLE_OPTIONS = [
  { value: '', label: 'اختر الدور...' },
  { value: 'admin', label: 'مدير النظام' },
  { value: 'monitor', label: 'مراقب' },
  { value: 'grader', label: 'مصحح' },
  { value: 'content', label: 'إدارة المحتوى' },
]

export const USER_STATUS_OPTIONS = [
  { value: 'active', label: 'نشط' },
  { value: 'pending', label: 'معلق' },
  { value: 'inactive', label: 'غير نشط' },
]

const ROLE_LABELS = {
  admin: 'مدير النظام',
  monitor: 'مراقب',
  grader: 'مصحح',
  content: 'إدارة المحتوى',
}

export function getRoleValueFromUser(user) {
  const primaryRole = user.role?.[0] ?? ''
  if (primaryRole.includes('مدير')) return 'admin'
  if (primaryRole.includes('مراقب')) return 'monitor'
  if (primaryRole.includes('مصحح')) return 'grader'
  if (primaryRole.includes('محتوى')) return 'content'
  return ''
}

export function getRoleLabelsFromValue(value) {
  const label = ROLE_LABELS[value]
  return label ? [label] : []
}

export const USER_ACTIVITIES = [
  {
    id: 'invite',
    parts: [
      { text: 'أحمد العتيبي', bold: true },
      { text: ' دعا مستخدماً جديداً ', bold: false },
      { text: '"مريم الحربي"', bold: true, accent: true },
    ],
    time: 'منذ 5 دقائق',
    iconBg: 'bg-[#ECFDF5]',
    iconColor: 'text-[#059669]',
  },
  {
    id: 'permissions',
    parts: [
      { text: 'تم تغيير صلاحيات ', bold: false },
      { text: 'نورة القحطاني', bold: true },
      { text: ' إلى مدقق أكاديمي', bold: false },
    ],
    time: 'منذ ساعة',
    iconBg: 'bg-[#EFF6FF]',
    iconColor: 'text-[#2563EB]',
  },
  {
    id: 'registration',
    parts: [
      { text: 'أكمل ', bold: false },
      { text: 'سالم الدوسري', bold: true },
      { text: ' عملية التسجيل', bold: false },
    ],
    time: 'منذ 3 ساعات',
    iconBg: 'bg-[#FFFBEB]',
    iconColor: 'text-[#D97706]',
  },
  {
    id: 'suspend',
    parts: [
      { text: 'تم إيقاف حساب ', bold: false },
      { text: 'فيصل الحربي', bold: true },
      { text: ' مؤقتاً', bold: false },
    ],
    time: 'أمس، 10:30 م',
    iconBg: 'bg-[#FFF1F2]',
    iconColor: 'text-[#E11D48]',
  },
  {
    id: 'security',
    parts: [
      {
        text: 'تحديث سياسة الأمان الخاصة بكلمات المرور',
        bold: false,
      },
    ],
    time: 'أمس، 02:15 م',
    iconBg: 'bg-[#F8FAFC]',
    iconColor: 'text-[#94A3B8]',
  },
]

export const ROLE_FILTER_OPTIONS = [
  { value: 'all', label: 'كل الأدوار' },
  { value: 'admin', label: 'مدير النظام' },
  { value: 'monitor', label: 'مراقب' },
  { value: 'grader', label: 'مصحح' },
]

export const STATUS_FILTER_OPTIONS = [
  { value: 'all', label: 'كل الحالات' },
  { value: 'active', label: 'نشط' },
  { value: 'pending', label: 'معلق' },
  { value: 'inactive', label: 'غير نشط' },
]
