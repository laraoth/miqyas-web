export const COMPETENCY_STATUS_OPTIONS = [
  { value: 'active', label: 'نشطة' },
  { value: 'inactive', label: 'غير نشطة' },
]

export const STATUS_FILTER_OPTIONS = [
  { value: 'all', label: 'الكل' },
  { value: 'active', label: 'نشطة' },
  { value: 'inactive', label: 'غير نشطة' },
]

export const COMPETENCIES_DATA = [
  {
    id: 'risk-analysis',
    name: 'تحليل المخاطر',
    description:
      'القدرة على تحديد وتقييم وتحليل المخاطر التشغيلية والمالية واتخاذ إجراءات التخفيف المناسبة.',
    status: 'active',
    questionCount: 1,
    examCount: 3,
    createdAt: '10 يناير 2026',
  },
  {
    id: 'decision-making',
    name: 'اتخاذ القرار',
    description:
      'مهارة تحليل البدائل المتاحة واتخاذ قرارات مدروسة بناءً على البيانات والسياق المؤسسي.',
    status: 'active',
    questionCount: 1,
    examCount: 2,
    createdAt: '12 يناير 2026',
  },
  {
    id: 'effective-communication',
    name: 'التواصل الفعّال',
    description:
      'القدرة على التواصل الواضح والمهني شفهياً وكتابياً مع مختلف أصحاب المصلحة.',
    status: 'active',
    questionCount: 2,
    examCount: 4,
    createdAt: '15 يناير 2026',
  },
  {
    id: 'regulatory-compliance',
    name: 'الامتثال التنظيمي',
    description:
      'فهم وتطبيق المتطلبات التنظيمية والقانونية ذات الصلة ببيئة العمل المالية.',
    status: 'active',
    questionCount: 1,
    examCount: 2,
    createdAt: '18 يناير 2026',
  },
  {
    id: 'strategic-leadership',
    name: 'القيادة الاستراتيجية',
    description:
      'توجيه الفرق نحو الأهداف الاستراتيجية ووضع الرؤية ومواءمة المبادرات مع أولويات المؤسسة.',
    status: 'active',
    questionCount: 1,
    examCount: 3,
    createdAt: '22 يناير 2026',
  },
  {
    id: 'team-management',
    name: 'إدارة الفريق',
    description:
      'إدارة أداء الفريق وتحفيز الأعضاء وتوزيع المهام بما يحقق الأهداف التشغيلية.',
    status: 'active',
    questionCount: 1,
    examCount: 2,
    createdAt: '25 يناير 2026',
  },
  {
    id: 'financial-analysis',
    name: 'التحليل المالي',
    description: 'تحليل البيانات والقوائم المالية واستخلاص مؤشرات تدعم اتخاذ القرار.',
    status: 'inactive',
    questionCount: 1,
    examCount: 1,
    createdAt: '1 فبراير 2026',
  },
  {
    id: 'cybersecurity-awareness',
    name: 'الوعي السيبراني',
    description:
      'الوعي بمخاطر الأمن السيبراني وأفضل الممارسات لحماية البيانات والأنظمة.',
    status: 'active',
    questionCount: 2,
    examCount: 3,
    createdAt: '5 فبراير 2026',
  },
]

export const COMPETENCY_OPTIONS = COMPETENCIES_DATA.map(({ id, name }) => ({ id, name }))

export function createCompetencyId(name) {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\u0600-\u06FF-]/g, '')

  return `${slug}-${Date.now().toString(36)}`
}

export function getTodayLabel() {
  return new Intl.DateTimeFormat('ar-SA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())
}

export function getStatusLabel(status) {
  return COMPETENCY_STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status
}

export function computeCompetencyStats(competencies) {
  const active = competencies.filter((competency) => competency.status === 'active').length
  const totalQuestions = competencies.reduce((sum, item) => sum + item.questionCount, 0)
  const totalExams = competencies.reduce((sum, item) => sum + item.examCount, 0)

  return [
    {
      key: 'total',
      label: 'إجمالي الكفاءات',
      value: String(competencies.length),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'total',
    },
    {
      key: 'active',
      label: 'الكفاءات النشطة',
      value: String(active),
      iconBg: 'bg-[#F0FDFA]',
      iconColor: 'text-[#14B8A6]',
      icon: 'active',
    },
    {
      key: 'questions',
      label: 'الأسئلة المرتبطة',
      value: String(totalQuestions),
      iconBg: 'bg-[#FAF5FF]',
      iconColor: 'text-[#9333EA]',
      icon: 'questions',
    },
    {
      key: 'exams',
      label: 'الاختبارات المرتبطة',
      value: String(totalExams),
      iconBg: 'bg-[#FFF7ED]',
      iconColor: 'text-[#EA580C]',
      icon: 'exams',
    },
  ]
}

export function getRelatedQuestions(competencyId, questions) {
  return questions.filter((question) => question.competencyId === competencyId)
}
