export const WORKFLOW_STATUS_OPTIONS = [
  { value: 'all', label: 'الكل' },
  { value: 'active', label: 'نشط' },
  { value: 'disabled', label: 'معطل' },
]

export const WORKFLOW_FORM_STATUS_OPTIONS = [
  { value: 'active', label: 'نشط' },
  { value: 'disabled', label: 'معطل' },
]

export const TRIGGER_OPTIONS = [
  { value: 'exam_completed', label: 'انتهاء الاختبار' },
  { value: 'results_published', label: 'نشر النتائج' },
  { value: 'penalty_applied', label: 'تطبيق عقوبة' },
  { value: 'session_started', label: 'بدء جلسة' },
  { value: 'session_ended', label: 'إنهاء جلسة' },
]

export const ACTION_OPTIONS = [
  { value: 'send_notification', label: 'إرسال إشعار' },
  { value: 'send_email', label: 'إرسال بريد إلكتروني' },
  { value: 'publish_result', label: 'نشر النتيجة' },
  { value: 'create_audit_log', label: 'إنشاء سجل تدقيق' },
  { value: 'alert_supervisor', label: 'تنبيه المشرف' },
]

export const WORKFLOWS_TABLE_DATA = [
  {
    id: 'wf-001',
    name: 'نشر النتائج تلقائياً',
    description: 'ينشر نتائج الاختبار ويرسل إشعاراً للمستخدمين فور اكتمال التصحيح.',
    trigger: 'results_published',
    actions: ['publish_result', 'send_notification'],
    status: 'active',
    createdAt: '10 يناير 2026',
    lastExecutedAt: '18 يونيو 2026 — 10:30',
    executionOrder: 5,
  },
  {
    id: 'wf-002',
    name: 'إشعار انتهاء الاختبار',
    description: 'يرسل بريداً وإشعاراً للمستخدم عند إتمام الاختبار بنجاح.',
    trigger: 'exam_completed',
    actions: ['send_email', 'send_notification'],
    status: 'active',
    createdAt: '15 يناير 2026',
    lastExecutedAt: '17 يونيو 2026 — 15:32',
    executionOrder: 4,
  },
  {
    id: 'wf-003',
    name: 'تدقيق العقوبات',
    description: 'ينشئ سجل تدقيق وينبه المشرف عند تطبيق عقوبة جديدة.',
    trigger: 'penalty_applied',
    actions: ['create_audit_log', 'alert_supervisor'],
    status: 'active',
    createdAt: '22 يناير 2026',
    lastExecutedAt: '18 يونيو 2026 — 09:15',
    executionOrder: 6,
  },
  {
    id: 'wf-004',
    name: 'مراقبة بدء الجلسات',
    description: 'يسجل بدء كل جلسة اختبار في سجل التدقيق للمراجعة.',
    trigger: 'session_started',
    actions: ['create_audit_log'],
    status: 'disabled',
    createdAt: '5 فبراير 2026',
    lastExecutedAt: '12 يونيو 2026 — 08:00',
    executionOrder: 2,
  },
  {
    id: 'wf-005',
    name: 'إغلاق الجلسة والإشعار',
    description: 'يرسل إشعاراً وينبه المشرف عند إنهاء جلسة اختبار.',
    trigger: 'session_ended',
    actions: ['send_notification', 'alert_supervisor'],
    status: 'active',
    createdAt: '18 فبراير 2026',
    lastExecutedAt: '16 يونيو 2026 — 11:20',
    executionOrder: 3,
  },
  {
    id: 'wf-006',
    name: 'تنبيه نشر النتائج للمشرف',
    description: 'ينبه المشرف ويرسل بريداً عند نشر نتائج اختبار جماعي.',
    trigger: 'results_published',
    actions: ['alert_supervisor', 'send_email'],
    status: 'disabled',
    createdAt: '1 مارس 2026',
    lastExecutedAt: '8 يونيو 2026 — 14:00',
    executionOrder: 1,
  },
]

export const EXECUTIONS_BY_WORKFLOW = {
  'wf-001': [
    { id: 'ex-001-1', date: '18 يونيو 2026 — 10:30', status: 'success', summary: 'نشر نتائج — أخلاقيات العمل' },
    { id: 'ex-001-2', date: '14 يونيو 2026 — 16:45', status: 'success', summary: 'نشر نتائج — تقييم المخاطر' },
    { id: 'ex-001-3', date: '6 يونيو 2026 — 09:00', status: 'success', summary: 'نشر نتائج — الأمن السيبراني' },
    { id: 'ex-001-4', date: '28 مايو 2026 — 11:15', status: 'failed', summary: 'فشل الإرسال — خطأ في البريد' },
    { id: 'ex-001-5', date: '20 مايو 2026 — 08:30', status: 'success', summary: 'نشر نتائج — أخلاقيات العمل' },
  ],
  'wf-002': [
    { id: 'ex-002-1', date: '17 يونيو 2026 — 15:32', status: 'success', summary: 'اكتمال — سارة الشمري' },
    { id: 'ex-002-2', date: '16 يونيو 2026 — 09:30', status: 'success', summary: 'اكتمال — أحمد العتيبي' },
    { id: 'ex-002-3', date: '15 يونيو 2026 — 14:10', status: 'success', summary: 'اكتمال — فيصل الحربي' },
  ],
  'wf-003': [
    { id: 'ex-003-1', date: '18 يونيو 2026 — 09:15', status: 'success', summary: 'عقوبة — تبديل نافذة' },
    { id: 'ex-003-2', date: '17 يونيو 2026 — 10:28', status: 'success', summary: 'عقوبة — غياب الوجه' },
    { id: 'ex-003-3', date: '15 يونيو 2026 — 16:55', status: 'success', summary: 'عقوبة — وجوه متعددة' },
  ],
  'wf-004': [
    { id: 'ex-004-1', date: '12 يونيو 2026 — 08:00', status: 'success', summary: 'بدء جلسة — الامتثال السنوي' },
  ],
  'wf-005': [
    { id: 'ex-005-1', date: '16 يونيو 2026 — 11:20', status: 'success', summary: 'إنهاء — نورة القحطاني' },
    { id: 'ex-005-2', date: '15 يونيو 2026 — 16:55', status: 'success', summary: 'إنهاء — سارة الشمري' },
  ],
  'wf-006': [
    { id: 'ex-006-1', date: '8 يونيو 2026 — 14:00', status: 'success', summary: 'نشر — لجنة الامتثال' },
  ],
}

export function createWorkflowId(name) {
  return `wf-${name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]/g, '')
    .slice(0, 20)}-${Date.now().toString(36)}`
}

export function getTriggerLabel(trigger) {
  return TRIGGER_OPTIONS.find((option) => option.value === trigger)?.label ?? trigger
}

export function getActionLabel(action) {
  return ACTION_OPTIONS.find((option) => option.value === action)?.label ?? action
}

export function getActionsSummary(actions) {
  if (!actions?.length) return '—'
  if (actions.length === 1) return getActionLabel(actions[0])
  return `${getActionLabel(actions[0])} +${actions.length - 1}`
}

export function getWorkflowStatusLabel(status) {
  return status === 'active' ? 'نشط' : 'معطل'
}

export function getTodayLabel() {
  return new Intl.DateTimeFormat('ar-SA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())
}

export function getWorkflowExecutions(workflowId) {
  return EXECUTIONS_BY_WORKFLOW[workflowId] ?? []
}

export function findLastExecution(workflows) {
  let latest = null
  let latestOrder = -1

  for (const item of workflows) {
    if (item.lastExecutedAt && (item.executionOrder ?? 0) > latestOrder) {
      latestOrder = item.executionOrder ?? 0
      latest = item.lastExecutedAt
    }
  }

  return latest ?? '—'
}
