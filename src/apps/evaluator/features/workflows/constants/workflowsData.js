import { EXAMS_DATA } from '../../exams/constants/examsData.js'

export const WORKFLOW_TABS = [
  { key: 'all', label: 'جميع الطلبات' },
  { key: 'pending', label: 'بانتظار الموافقة' },
  { key: 'approved', label: 'تمت الموافقة' },
  { key: 'rejected', label: 'مرفوضة' },
]

export const WORKFLOW_TYPE_OPTIONS = [
  { value: 'question_bank', label: 'بنك أسئلة' },
  { value: 'exam', label: 'اختبار' },
  { value: 'result_publication', label: 'نشر نتائج' },
  { value: 'competency', label: 'كفاءة' },
  { value: 'manual_grading', label: 'تصحيح يدوي' },
]

export const WORKFLOW_STATUS_FILTER_OPTIONS = [
  { value: 'all', label: 'كل الحالات' },
  { value: 'pending', label: 'بانتظار الموافقة' },
  { value: 'approved', label: 'تمت الموافقة' },
  { value: 'rejected', label: 'مرفوضة' },
  { value: 'completed', label: 'مكتملة' },
]

export const WORKFLOW_TYPE_FILTER_OPTIONS = [
  { value: 'all', label: 'كل الأنواع' },
  ...WORKFLOW_TYPE_OPTIONS,
]

export const RELATED_ENTITY_OPTIONS = {
  question_bank: [
    { value: 'qb-risk', label: 'بنك أسئلة المخاطر التشغيلية' },
    { value: 'qb-compliance', label: 'بنك أسئلة الامتثال' },
    { value: 'qb-leadership', label: 'بنك أسئلة القيادة' },
  ],
  exam: EXAMS_DATA.map((exam) => ({ value: exam.id, label: exam.name })),
  result_publication: [
    { value: 'rp-1', label: 'نتائج اختبار الامتثال — دفعة يونيو' },
    { value: 'rp-2', label: 'نتائج تقييم المخاطر — دفعة 1' },
  ],
  competency: [
    { value: 'comp-financial', label: 'التحليل المالي' },
    { value: 'comp-compliance', label: 'الامتثال التنظيمي' },
    { value: 'comp-leadership', label: 'القيادة الاستراتيجية' },
  ],
  manual_grading: [
    { value: 'mg-batch-1', label: 'دفعة تصحيح — تقييم المخاطر' },
    { value: 'mg-batch-2', label: 'دفعة تصحيح — الامتثال' },
  ],
}

export const CURRENT_CREATOR_NAME = 'أحمد المقيّم'

export const EMPTY_WORKFLOW_FORM = {
  type: '',
  relatedEntityId: '',
  description: '',
}

function buildTimeline(status, creatorName, createdAt, approvalComment, rejectionReason) {
  const base = [
    {
      key: 'created',
      label: 'إنشاء الطلب',
      actor: creatorName,
      date: createdAt,
      status: 'completed',
    },
    {
      key: 'review',
      label: 'مراجعة المقيّم',
      actor: 'فريق التقييم',
      date: status === 'pending' ? 'قيد المراجعة' : createdAt,
      status: status === 'pending' ? 'current' : 'completed',
    },
    {
      key: 'approval',
      label: 'اعتماد الإدارة',
      actor:
        status === 'approved' || status === 'completed'
          ? 'مدير التقييم'
          : status === 'rejected'
            ? 'مدير التقييم'
            : null,
      date:
        status === 'approved' || status === 'completed' || status === 'rejected'
          ? createdAt
          : '—',
      status:
        status === 'pending'
          ? 'upcoming'
          : status === 'rejected'
            ? 'rejected'
            : 'completed',
      note: status === 'rejected' ? rejectionReason : approvalComment,
    },
  ]

  if (status === 'completed') {
    base.push({
      key: 'completed',
      label: 'اكتمال التنفيذ',
      actor: 'النظام',
      date: createdAt,
      status: 'completed',
    })
  }

  return base
}

export const WORKFLOWS_DATA = [
  {
    id: 'wf-1',
    workflowId: 'WF-28471',
    type: 'question_bank',
    description: 'طلب اعتماد بنك أسئلة المخاطر التشغيلية قبل النشر للمرشحين.',
    creatorName: 'سارة المقيّمة',
    status: 'pending',
    createdAt: '18 يونيو 2026',
    relatedEntity: { id: 'qb-risk', label: 'بنك أسئلة المخاطر التشغيلية', type: 'question_bank' },
    approvalComment: null,
    rejectionReason: null,
  },
  {
    id: 'wf-2',
    workflowId: 'WF-28468',
    type: 'result_publication',
    description: 'طلب اعتماد نشر نتائج اختبار الامتثال لدفعة يونيو 2026.',
    creatorName: 'أحمد المقيّم',
    status: 'pending',
    createdAt: '18 يونيو 2026',
    relatedEntity: { id: 'rp-1', label: 'نتائج اختبار الامتثال — دفعة يونيو', type: 'result_publication' },
    approvalComment: null,
    rejectionReason: null,
  },
  {
    id: 'wf-3',
    workflowId: 'WF-28462',
    type: 'exam',
    description: 'طلب تفعيل اختبار التحليل المالي والمخاطر للمرشحين الجدد.',
    creatorName: 'محمد الشمري',
    status: 'pending',
    createdAt: '17 يونيو 2026',
    relatedEntity: { id: 'exam-4', label: 'التحليل المالي والمخاطر', type: 'exam' },
    approvalComment: null,
    rejectionReason: null,
  },
  {
    id: 'wf-4',
    workflowId: 'WF-28455',
    type: 'competency',
    description: 'اعتماد كفاءة الامتثال التنظيمي وربطها ببنك الأسئلة.',
    creatorName: 'أحمد المقيّم',
    status: 'approved',
    createdAt: '16 يونيو 2026',
    relatedEntity: { id: 'comp-compliance', label: 'الامتثال التنظيمي', type: 'competency' },
    approvalComment: 'معتمد — الكفاءة مكتملة ومتوافقة مع المعايير.',
    rejectionReason: null,
  },
  {
    id: 'wf-5',
    workflowId: 'WF-28448',
    type: 'manual_grading',
    description: 'اعتماد دفعة التصحيح اليدوي لاختبار تقييم المخاطر.',
    creatorName: 'سارة المقيّمة',
    status: 'approved',
    createdAt: '15 يونيو 2026',
    relatedEntity: { id: 'mg-batch-1', label: 'دفعة تصحيح — تقييم المخاطر', type: 'manual_grading' },
    approvalComment: 'تمت مراجعة جميع الإجابات وفق المعايير.',
    rejectionReason: null,
  },
  {
    id: 'wf-6',
    workflowId: 'WF-28440',
    type: 'exam',
    description: 'طلب نشر اختبار القيادة الاستراتيجية قبل اكتمال المراجعة النهائية.',
    creatorName: 'فيصل العتيبي',
    status: 'rejected',
    createdAt: '14 يونيو 2026',
    relatedEntity: { id: 'exam-3', label: 'القيادة الاستراتيجية والتواصل', type: 'exam' },
    approvalComment: null,
    rejectionReason: 'الاختبار لا يزال في حالة مسودة ويحتاج مراجعة إضافية للأسئلة.',
  },
  {
    id: 'wf-7',
    workflowId: 'WF-28435',
    type: 'result_publication',
    description: 'اعتماد ونشر نتائج تقييم المخاطر — الدفعة الأولى.',
    creatorName: 'أحمد المقيّم',
    status: 'completed',
    createdAt: '13 يونيو 2026',
    relatedEntity: { id: 'rp-2', label: 'نتائج تقييم المخاطر — دفعة 1', type: 'result_publication' },
    approvalComment: 'تم الاعتماد والنشر بنجاح.',
    rejectionReason: null,
  },
  {
    id: 'wf-8',
    workflowId: 'WF-28430',
    type: 'question_bank',
    description: 'اعتماد تحديثات بنك أسئلة الامتثال — الإصدار 2.1.',
    creatorName: 'نورة السعيد',
    status: 'completed',
    createdAt: '12 يونيو 2026',
    relatedEntity: { id: 'qb-compliance', label: 'بنك أسئلة الامتثال', type: 'question_bank' },
    approvalComment: 'التحديثات معتمدة ومطبقة.',
    rejectionReason: null,
  },
  {
    id: 'wf-9',
    workflowId: 'WF-28425',
    type: 'manual_grading',
    description: 'طلب اعتماد تصحيحات دفعة الامتثال قبل نشر النتائج.',
    creatorName: 'خالد المنصور',
    status: 'pending',
    createdAt: '18 يونيو 2026',
    relatedEntity: { id: 'mg-batch-2', label: 'دفعة تصحيح — الامتثال', type: 'manual_grading' },
    approvalComment: null,
    rejectionReason: null,
  },
]

export const RECENT_WORKFLOW_ACTIVITIES = [
  {
    id: 'act-1',
    title: 'طلب جديد بانتظار الموافقة',
    description: 'WF-28471 • بنك أسئلة المخاطر — منذ 30 دقيقة',
    borderColor: 'border-[#F59E0B]',
    fillColor: 'bg-[#F59E0B]',
  },
  {
    id: 'act-2',
    title: 'تم اعتماد طلب نشر نتائج',
    description: 'WF-28435 • نتائج تقييم المخاطر — منذ ساعتين',
    borderColor: 'border-[#14B8A6]',
    fillColor: 'bg-[#14B8A6]',
  },
  {
    id: 'act-3',
    title: 'تم رفض طلب نشر اختبار',
    description: 'WF-28440 • القيادة الاستراتيجية — أمس',
    borderColor: 'border-[#EF4444]',
    fillColor: 'bg-[#EF4444]',
  },
  {
    id: 'act-4',
    title: 'اكتمال تنفيذ طلب الاعتماد',
    description: 'WF-28430 • بنك أسئلة الامتثال — أمس',
    borderColor: 'border-[#2563EB]',
    fillColor: 'bg-[#2563EB]',
  },
]

export function enrichWorkflow(workflow) {
  return {
    ...workflow,
    typeLabel: getWorkflowTypeLabel(workflow.type),
    timeline: buildTimeline(
      workflow.status,
      workflow.creatorName,
      workflow.createdAt,
      workflow.approvalComment,
      workflow.rejectionReason,
    ),
  }
}

export function createWorkflowId() {
  return `WF-${Math.floor(28000 + Math.random() * 999)}`
}

export function getTodayLabel() {
  return new Intl.DateTimeFormat('ar-SA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())
}

export function getWorkflowTypeLabel(type) {
  return WORKFLOW_TYPE_OPTIONS.find((option) => option.value === type)?.label ?? type
}

export function getWorkflowStatusLabel(status) {
  const labels = {
    pending: 'بانتظار الموافقة',
    approved: 'تمت الموافقة',
    rejected: 'مرفوضة',
    completed: 'مكتملة',
  }
  return labels[status] ?? status
}

export function isCreatedToday(createdAt) {
  const today = getTodayLabel()
  return createdAt === today || createdAt.includes('18 يونيو 2026')
}

export function canReviewWorkflow(workflow) {
  return workflow.status === 'pending'
}

export function computeWorkflowStats(workflows) {
  return [
    {
      key: 'total',
      label: 'إجمالي الطلبات',
      value: String(workflows.length),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'total',
    },
    {
      key: 'pending',
      label: 'بانتظار الموافقة',
      value: String(workflows.filter((item) => item.status === 'pending').length),
      iconBg: 'bg-[#FEF3C7]',
      iconColor: 'text-[#B45309]',
      icon: 'pending',
    },
    {
      key: 'approved',
      label: 'تمت الموافقة',
      value: String(workflows.filter((item) => item.status === 'approved').length),
      iconBg: 'bg-[#F0FDFA]',
      iconColor: 'text-[#14B8A6]',
      icon: 'approved',
    },
    {
      key: 'rejected',
      label: 'مرفوضة',
      value: String(workflows.filter((item) => item.status === 'rejected').length),
      iconBg: 'bg-[#FEF2F2]',
      iconColor: 'text-[#DC2626]',
      icon: 'rejected',
    },
    {
      key: 'today',
      label: 'أُنشئت اليوم',
      value: String(workflows.filter((item) => isCreatedToday(item.createdAt)).length),
      iconBg: 'bg-[#FAF5FF]',
      iconColor: 'text-[#9333EA]',
      icon: 'today',
    },
    {
      key: 'completed',
      label: 'مكتملة',
      value: String(workflows.filter((item) => item.status === 'completed').length),
      iconBg: 'bg-[#F0FDF4]',
      iconColor: 'text-[#16A34A]',
      icon: 'completed',
    },
  ]
}

export function workflowMatchesTab(workflow, activeTab) {
  if (activeTab === 'all') return true
  return workflow.status === activeTab
}

export function workflowMatchesFilters(workflow, filters) {
  const query = filters.searchQuery.trim().toLowerCase()

  if (filters.typeFilter !== 'all' && workflow.type !== filters.typeFilter) {
    return false
  }

  if (filters.statusFilter !== 'all' && workflow.status !== filters.statusFilter) {
    return false
  }

  if (!query) {
    return true
  }

  return (
    workflow.workflowId.toLowerCase().includes(query) ||
    workflow.description.toLowerCase().includes(query) ||
    workflow.creatorName.toLowerCase().includes(query) ||
    workflow.relatedEntity.label.toLowerCase().includes(query) ||
    getWorkflowTypeLabel(workflow.type).toLowerCase().includes(query)
  )
}

export function buildWorkflowFromForm(form) {
  const relatedOptions = RELATED_ENTITY_OPTIONS[form.type] ?? []
  const relatedEntity = relatedOptions.find((option) => option.value === form.relatedEntityId)

  return {
    id: `wf-${Date.now().toString(36)}`,
    workflowId: createWorkflowId(),
    type: form.type,
    description: form.description,
    creatorName: CURRENT_CREATOR_NAME,
    status: 'pending',
    createdAt: getTodayLabel(),
    relatedEntity: {
      id: form.relatedEntityId,
      label: relatedEntity?.label ?? form.relatedEntityId,
      type: form.type,
    },
    approvalComment: null,
    rejectionReason: null,
  }
}

export function applyWorkflowApproval(workflow, comment = '') {
  return {
    ...workflow,
    status: 'approved',
    approvalComment: comment.trim() || 'تم اعتماد الطلب.',
    rejectionReason: null,
  }
}

export function applyWorkflowRejection(workflow, reason) {
  return {
    ...workflow,
    status: 'rejected',
    rejectionReason: reason,
    approvalComment: null,
  }
}
