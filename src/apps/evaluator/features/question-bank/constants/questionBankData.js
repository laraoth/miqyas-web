import { CATEGORIES_DATA } from '../../categories/constants/categoriesData.js'
import { COMPETENCY_OPTIONS } from '../../competencies/constants/competenciesData.js'

export const COMPETENCIES = COMPETENCY_OPTIONS

export const QUESTION_TYPE_OPTIONS = [
  { value: 'all', label: 'كل الأنواع' },
  { value: 'mcq', label: 'متعدد الخيارات' },
  { value: 'true_false', label: 'صح وخطأ' },
  { value: 'essay', label: 'مقالي' },
]

export const QUESTION_TYPE_FORM_OPTIONS = QUESTION_TYPE_OPTIONS.filter(
  (option) => option.value !== 'all',
)

export const DIFFICULTY_OPTIONS = [
  { value: 'all', label: 'كل المستويات' },
  { value: 'easy', label: 'سهل' },
  { value: 'medium', label: 'متوسط' },
  { value: 'hard', label: 'صعب' },
]

export const DIFFICULTY_FORM_OPTIONS = DIFFICULTY_OPTIONS.filter(
  (option) => option.value !== 'all',
)

export const STATUS_OPTIONS = [
  { value: 'published', label: 'منشور' },
  { value: 'draft', label: 'مسودة' },
]

export const CATEGORY_FILTER_OPTIONS = [
  { value: 'all', label: 'كل الفئات' },
  ...CATEGORIES_DATA.map((category) => ({
    value: category.id,
    label: category.name,
  })),
]

export const COMPETENCY_FILTER_OPTIONS = [
  { value: 'all', label: 'كل الكفاءات' },
  ...COMPETENCIES.map((competency) => ({
    value: competency.id,
    label: competency.name,
  })),
]

export const QUESTIONS_DATA = [
  {
    id: 'q-1',
    text: 'ما أفضل إجراء عند اكتشاف مخاطرة تشغيلية جديدة في بيئة العمل؟',
    type: 'mcq',
    categoryId: 'operational-risk',
    competencyId: 'risk-analysis',
    difficulty: 'medium',
    status: 'published',
    createdAt: '5 فبراير 2026',
    mcq: {
      options: {
        A: 'تجاهلها حتى تتفاقم',
        B: 'توثيقها وتقييمها ووضع خطة معالجة',
        C: 'إبلاغ الإدارة فقط دون توثيق',
        D: 'نقل المسؤولية لفريق آخر',
      },
      correctAnswer: 'B',
    },
  },
  {
    id: 'q-2',
    text: 'يجب الإبلاغ عن المعاملات المشبوهة وفقاً لسياسات مكافحة غسل الأموال.',
    type: 'true_false',
    categoryId: 'compliance',
    competencyId: 'regulatory-compliance',
    difficulty: 'easy',
    status: 'published',
    createdAt: '8 فبراير 2026',
    trueFalse: { correctValue: true },
  },
  {
    id: 'q-3',
    text: 'اشرح كيفية تقييم مخاطر الائتمان في القطاع المصرفي مع ذكر أهم المؤشرات.',
    type: 'essay',
    categoryId: 'operational-risk',
    competencyId: 'financial-analysis',
    difficulty: 'hard',
    status: 'published',
    createdAt: '10 فبراير 2026',
    essay: {
      modelAnswer:
        'يتضمن التقييم تحليل القدرة الائتمانية، تاريخ السداد، الضمانات، والقطاع الاقتصادي مع استخدام مؤشرات مثل نسبة الدين إلى الدخل.',
      evaluationNotes: 'يُقيَّم وضوح التحليل وذكر المؤشرات والمنهجية.',
    },
  },
  {
    id: 'q-4',
    text: 'أي من التالي يُعد من مهارات القيادة الاستراتيجية؟',
    type: 'mcq',
    categoryId: 'strategic-leadership',
    competencyId: 'strategic-leadership',
    difficulty: 'medium',
    status: 'published',
    createdAt: '12 فبراير 2026',
    mcq: {
      options: {
        A: 'إدارة الجدول الزمني اليومي فقط',
        B: 'وضع رؤية طويلة المدى ومواءمة الأهداف',
        C: 'متابعة الحضور والانصراف',
        D: 'إعداد التقارير الإدارية الروتينية',
      },
      correctAnswer: 'B',
    },
  },
  {
    id: 'q-5',
    text: 'التواصل الكتابي المهني لا يتطلب مراجعة لغوية قبل الإرسال.',
    type: 'true_false',
    categoryId: 'written-communication',
    competencyId: 'effective-communication',
    difficulty: 'easy',
    status: 'draft',
    createdAt: '14 فبراير 2026',
    trueFalse: { correctValue: false },
  },
  {
    id: 'q-6',
    text: 'صف خطة استجابة فعّالة لحادث أمني سيبراني محتمل.',
    type: 'essay',
    categoryId: 'operational-risk',
    competencyId: 'cybersecurity-awareness',
    difficulty: 'hard',
    status: 'draft',
    createdAt: '16 فبراير 2026',
    essay: {
      modelAnswer:
        'تشمل الخطة الاكتشاف، العزل، التقييم، الإبلاغ، الاستعادة، والمراجعة اللاحقة مع تحديد الأدوار والمسؤوليات.',
      evaluationNotes: 'التركيز على تسلسل الإجراءات ووضوح الأدوار.',
    },
  },
  {
    id: 'q-7',
    text: 'ما الهدف الأساسي من تقييم الكفاءات في بيئة العمل؟',
    type: 'mcq',
    categoryId: 'team-leadership',
    competencyId: 'team-management',
    difficulty: 'easy',
    status: 'published',
    createdAt: '18 فبراير 2026',
    mcq: {
      options: {
        A: 'معاقبة الأداء الضعيف فقط',
        B: 'قياس القدرات وتوجيه التطوير المهني',
        C: 'تقليل عدد الموظفين',
        D: 'إلغاء التدريب الداخلي',
      },
      correctAnswer: 'B',
    },
  },
  {
    id: 'q-8',
    text: 'يمكن مشاركة بيانات العملاء الحساسة عبر البريد الشخصي إذا كان ذلك أسرع.',
    type: 'true_false',
    categoryId: 'compliance',
    competencyId: 'cybersecurity-awareness',
    difficulty: 'medium',
    status: 'published',
    createdAt: '20 فبراير 2026',
    trueFalse: { correctValue: false },
  },
  {
    id: 'q-9',
    text: 'حلل أثر قرار إداري على أداء الفريق واقترح بدائل عملية.',
    type: 'essay',
    categoryId: 'strategic-leadership',
    competencyId: 'decision-making',
    difficulty: 'medium',
    status: 'draft',
    createdAt: '22 فبراير 2026',
    essay: {
      modelAnswer:
        'يتضمن التحليل السياق، الأثر على الأداء، المخاطر، والبدائل مع تبرير القرار المقترح.',
      evaluationNotes: 'يُقيَّم التحليل المنطقي وواقعية البدائل.',
    },
  },
  {
    id: 'q-10',
    text: 'أي عنصر يعزز التواصل الشفهي الفعّال في الاجتماعات؟',
    type: 'mcq',
    categoryId: 'verbal-communication',
    competencyId: 'effective-communication',
    difficulty: 'medium',
    status: 'published',
    createdAt: '24 فبراير 2026',
    mcq: {
      options: {
        A: 'مقاطعة المتحدث باستمرار',
        B: 'الاستماع الفعّال وتوضيح النقاط الرئيسية',
        C: 'تجنب طرح الأسئلة',
        D: 'الاعتماد على المصطلحات المعقدة فقط',
      },
      correctAnswer: 'B',
    },
  },
]

export function createQuestionId() {
  return `q-${Date.now().toString(36)}`
}

export function getTodayLabel() {
  return new Intl.DateTimeFormat('ar-SA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())
}

export function getCategoryName(categoryId) {
  return CATEGORIES_DATA.find((category) => category.id === categoryId)?.name ?? '—'
}

export function getCompetencyName(competencyId) {
  return COMPETENCIES.find((competency) => competency.id === competencyId)?.name ?? '—'
}

export function getQuestionTypeLabel(type) {
  return (
    QUESTION_TYPE_FORM_OPTIONS.find((option) => option.value === type)?.label ?? type
  )
}

export function getDifficultyLabel(difficulty) {
  return DIFFICULTY_FORM_OPTIONS.find((option) => option.value === difficulty)?.label ?? difficulty
}

export function getStatusLabel(status) {
  return STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status
}

export function computeQuestionStats(questions) {
  const mcq = questions.filter((question) => question.type === 'mcq').length
  const trueFalse = questions.filter((question) => question.type === 'true_false').length
  const essay = questions.filter((question) => question.type === 'essay').length
  const categoriesUsed = new Set(questions.map((question) => question.categoryId)).size
  const competenciesLinked = new Set(questions.map((question) => question.competencyId)).size

  return [
    {
      key: 'total',
      label: 'إجمالي الأسئلة',
      value: String(questions.length),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'total',
    },
    {
      key: 'mcq',
      label: 'أسئلة متعددة الخيارات',
      value: String(mcq),
      iconBg: 'bg-[#F0FDFA]',
      iconColor: 'text-[#14B8A6]',
      icon: 'mcq',
    },
    {
      key: 'true-false',
      label: 'أسئلة صح وخطأ',
      value: String(trueFalse),
      iconBg: 'bg-[#FAF5FF]',
      iconColor: 'text-[#9333EA]',
      icon: 'trueFalse',
    },
    {
      key: 'essay',
      label: 'أسئلة مقالية',
      value: String(essay),
      iconBg: 'bg-[#FFF7ED]',
      iconColor: 'text-[#EA580C]',
      icon: 'essay',
    },
    {
      key: 'categories',
      label: 'الفئات المستخدمة',
      value: String(categoriesUsed),
      iconBg: 'bg-[#FEF3C7]',
      iconColor: 'text-[#B45309]',
      icon: 'categories',
    },
    {
      key: 'competencies',
      label: 'الكفاءات المرتبطة',
      value: String(competenciesLinked),
      iconBg: 'bg-[#FEF2F2]',
      iconColor: 'text-[#DC2626]',
      icon: 'competencies',
    },
  ]
}

export const EMPTY_MCQ = {
  options: { A: '', B: '', C: '', D: '' },
  correctAnswer: 'A',
}

export const EMPTY_TRUE_FALSE = {
  correctValue: true,
}

export const EMPTY_ESSAY = {
  modelAnswer: '',
  evaluationNotes: '',
}
