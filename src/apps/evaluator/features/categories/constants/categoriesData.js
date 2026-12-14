export const CATEGORIES_DATA = [
  {
    id: 'leadership',
    name: 'القيادة',
    description: 'فئات تقييم مهارات القيادة والإدارة على المستويات المختلفة.',
    parentId: null,
    questionCount: 48,
    createdAt: '12 يناير 2026',
  },
  {
    id: 'strategic-leadership',
    name: 'القيادة الاستراتيجية',
    description: 'تقييم القدرة على وضع الرؤية واتخاذ القرارات الاستراتيجية.',
    parentId: 'leadership',
    questionCount: 22,
    createdAt: '14 يناير 2026',
  },
  {
    id: 'team-leadership',
    name: 'قيادة الفريق',
    description: 'تقييم مهارات إدارة الفرق وتحفيز الأداء الجماعي.',
    parentId: 'leadership',
    questionCount: 26,
    createdAt: '14 يناير 2026',
  },
  {
    id: 'communication',
    name: 'التواصل',
    description: 'فئات تقييم مهارات التواصل المهني بأشكاله المختلفة.',
    parentId: null,
    questionCount: 36,
    createdAt: '18 يناير 2026',
  },
  {
    id: 'written-communication',
    name: 'التواصل الكتابي',
    description: 'تقييم القدرة على التعبير الكتابي الواضح والمهني.',
    parentId: 'communication',
    questionCount: 18,
    createdAt: '20 يناير 2026',
  },
  {
    id: 'verbal-communication',
    name: 'التواصل الشفهي',
    description: 'تقييم مهارات العرض والتواصل الشفهي الفعّال.',
    parentId: 'communication',
    questionCount: 18,
    createdAt: '20 يناير 2026',
  },
  {
    id: 'risk-management',
    name: 'إدارة المخاطر',
    description: 'فئات أسئلة متعلقة بتحديد وتقييم ومعالجة المخاطر.',
    parentId: null,
    questionCount: 32,
    createdAt: '5 فبراير 2026',
  },
  {
    id: 'operational-risk',
    name: 'المخاطر التشغيلية',
    description: 'تقييم فهم المخاطر التشغيلية وآليات التخفيف منها.',
    parentId: 'risk-management',
    questionCount: 16,
    createdAt: '8 فبراير 2026',
  },
  {
    id: 'compliance',
    name: 'الامتثال',
    description: 'فئات تقييم المعرفة بمتطلبات الامتثال والتنظيم.',
    parentId: null,
    questionCount: 28,
    createdAt: '10 فبراير 2026',
  },
]

export function createCategoryId(name) {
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

export function getCategoryById(categories, id) {
  return categories.find((category) => category.id === id) ?? null
}

export function getParentName(categories, parentId) {
  if (!parentId) return '—'
  return getCategoryById(categories, parentId)?.name ?? '—'
}

export function getChildCategories(categories, parentId) {
  return categories.filter((category) => category.parentId === parentId)
}

export function getRootCategories(categories) {
  return getChildCategories(categories, null)
}

export function countSubcategories(categories, categoryId) {
  return getChildCategories(categories, categoryId).length
}

export function getDescendantIds(categories, categoryId) {
  const children = getChildCategories(categories, categoryId)
  return children.flatMap((child) => [child.id, ...getDescendantIds(categories, child.id)])
}

export function computeCategoryStats(categories) {
  const roots = getRootCategories(categories)
  const subs = categories.filter((category) => category.parentId !== null)
  const totalQuestions = categories.reduce((sum, category) => sum + category.questionCount, 0)

  return [
    {
      key: 'total',
      label: 'إجمالي الفئات',
      value: String(categories.length),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'total',
    },
    {
      key: 'main',
      label: 'الفئات الرئيسية',
      value: String(roots.length),
      iconBg: 'bg-[#F0FDFA]',
      iconColor: 'text-[#14B8A6]',
      icon: 'main',
    },
    {
      key: 'sub',
      label: 'الفئات الفرعية',
      value: String(subs.length),
      iconBg: 'bg-[#FAF5FF]',
      iconColor: 'text-[#9333EA]',
      icon: 'sub',
    },
    {
      key: 'questions',
      label: 'عدد الأسئلة المرتبطة',
      value: String(totalQuestions),
      iconBg: 'bg-[#FFF7ED]',
      iconColor: 'text-[#EA580C]',
      icon: 'questions',
    },
  ]
}

export function getParentOptions(categories, excludeId = null) {
  const excluded = excludeId
    ? new Set([excludeId, ...getDescendantIds(categories, excludeId)])
    : new Set()

  return categories.filter((category) => !excluded.has(category.id))
}
