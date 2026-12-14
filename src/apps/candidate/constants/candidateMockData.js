import '@fontsource/cairo/400.css'
import '@fontsource/cairo/500.css'
import '@fontsource/cairo/600.css'
import '@fontsource/cairo/700.css'

export const MOCK_CANDIDATE = {
  id: '8829-XQ',
  name: 'ج. سيمونز',
  initials: 'جس',
  roleLabel: 'محلل',
  fullName: 'جاسم سيمونز',
}

export const MOCK_ASSESSMENT = {
  id: 'exam-alpha-001',
  code: 'EXAM-ALPHA-001',
  title: 'امتحان ألفا التأسيسي التكيفي',
  shortTitle: 'تحليل تخفيف المخاطر',
  description: 'امتحان تكيفي يغطي الكفاءات الأساسية الثلاث.',
  longDescription:
    'يقيّم هذا التقييم قدرتك على اتخاذ قرارات ضمن أطر مخاطر المؤسسة والحوكمة والامتثال.',
  status: 'published',
  statusLabel: 'منشور',
  badges: ['منشور', 'شهادة', 'أونلاين'],
  durationMinutes: 30,
  questionsCount: 10,
  difficulty: 3,
  difficultyLabel: 'متقدم',
  passMark: 60,
  modulesCount: 8,
  levelBadge: 'مستوى 4 — تنفيذي معتمد',
  proctorsAvailable: 0,
  publishedAt: '2026-07-03',
  updatedAt: '2026-07-03',
  adaptive: true,
  randomized: true,
  rules: [
    { key: 'review', label: 'مراجعة بعد الإرسال', enabled: true },
    { key: 'flag', label: 'وضع علامة للمراجعة', enabled: true },
    { key: 'timer', label: 'إظهار المؤقّت', enabled: true },
    { key: 'answers', label: 'إظهار الإجابات الصحيحة', enabled: false },
  ],
  security: [
    { key: 'webcam', label: 'الكاميرا مطلوبة', enabled: true },
    { key: 'lockdown', label: 'متصفح مقفول', enabled: true },
  ],
}

export const MOCK_DASHBOARD_STATS = {
  finalizedResults: 0,
  averageScore: 0,
}

export const MOCK_QUESTIONS = [
  {
    id: 'q1',
    index: 1,
    total: 20,
    type: 'mcq',
    sectionTag: 'ضوابط أساسية',
    typeTag: 'اختيار واحد',
    title: 'تحليل تخفيف المخاطر',
    prompt:
      'بناءً على الإفصاح المالي، أي ضابط يحافظ بشكل أفضل على ثبات مسار التدقيق أثناء المزامنة؟',
    options: [
      {
        id: 'a',
        title: 'تجزئة دفتر الأستاذ الموزّع',
        description: 'يستخدم توقيعات مشفّرة متسلسلة لمنع التعديل بأثر رجعي.',
        recommended: true,
      },
      {
        id: 'b',
        title: 'لقطات نقطة زمنية',
        description: 'ينشئ نسخاً للقراءة فقط على فترات محددة.',
      },
      {
        id: 'c',
        title: 'تشفير متماثل مؤقت',
        description: 'مفاتيح جلسة دوّارة تجعل البيانات غير قابلة للقراءة بعد الانتهاء.',
      },
    ],
  },
  {
    id: 'q6',
    index: 6,
    total: 20,
    type: 'video',
    sectionTag: 'استجابة فيديو',
    typeTag: 'استجابة فيديو',
    title: 'سجّل شرحك',
    prompt:
      'سجّل فيديو قصيراً تشرح فيه كيف تتعامل مع هذه الحالة مع الحفاظ على أسلوب مهني ومختصر.',
    tip: 'استخدم الكاميرا لتسجيل إجابتك. اجعل المقطع أقل من دقيقتين.',
  },
]

export const MOCK_ANALYTICS = {
  competencies: [
    { key: 'risk', label: 'إدارة المخاطر', short: 'المخاطر', value: 92 },
    { key: 'compliance', label: 'الامتثال والقانون', short: 'الامتثال', value: 88 },
    { key: 'ethics', label: 'المعايير الأخلاقية', short: 'الأخلاق', value: 95 },
    { key: 'strategy', label: 'الإشراف الاستراتيجي', short: 'الاستراتيجية', value: 42 },
  ],
  recommendation:
    'يُظهر المرشح تبايناً عالياً في الإشراف الاستراتيجي لكنه يتفوق في إدارة المخاطر. يُوصى بوضعه في أدوار التدقيق الداخلي أو قيادة الامتثال.',
  credentials: [
    { id: 1, title: 'خبير امتثال', verifiedAt: 'نوفمبر 2023', icon: 'gavel' },
    { id: 2, title: 'محلل بيانات', verifiedAt: 'يناير 2024', icon: 'chart' },
    { id: 3, title: 'حارس أخلاقي', verifiedAt: 'فبراير 2024', icon: 'lock' },
  ],
}

export const MOCK_CHECKPOINT_CHECKS = [
  {
    id: 'gps',
    title: 'النطاق الجغرافي',
    subtitle: 'منطقة مؤسسية مصرّح بها',
    status: 'تم التحقق',
  },
  {
    id: 'camera',
    title: 'الوصول للكاميرا',
    subtitle: 'التحقق البيومتري من الهوية نشط',
    status: 'مصرّح',
  },
  {
    id: 'mic',
    title: 'التحكم بالميكروفون',
    subtitle: 'كشف الاحتيال المحيطي مفعّل',
    status: 'مصرّح',
  },
  {
    id: 'root',
    title: 'فحص سلامة النظام',
    subtitle: 'التحقق من سلامة نواة نظام التشغيل',
    status: 'ناجح',
  },
]

export const MOCK_SYNC_STEPS = [
  {
    id: 'questions',
    title: 'بيانات الأسئلة',
    subtitle: 'تمت مطابقة ١٤٢ مدخلاً',
    status: 'secure',
    statusLabel: 'آمن',
  },
  {
    id: 'media',
    title: 'ملفات الوسائط (فيديو عالي الدقة)',
    subtitle: 'تم رفع ٣ من أصل ٤ ملفات...',
    status: 'syncing',
    statusLabel: 'مزامنة',
  },
  {
    id: 'telemetry',
    title: 'البيانات الوصفية والقياس',
    subtitle: 'بانتظار المصافحة النهائية',
    status: 'pending',
    statusLabel: 'معلّق',
  },
]
