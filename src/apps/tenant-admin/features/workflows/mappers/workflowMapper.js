import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'

const WORKFLOW_TYPE_LABELS = {
  result_publication: 'نشر نتيجة',
  exam_publication: 'نشر امتحان',
  publish_approval: 'موافقة نشر',
  publish: 'نشر',
  approval: 'اعتماد',
}

const RESOURCE_TYPE_LABELS = {
  assessment_result: 'نتيجة تقييم',
  exam: 'امتحان',
}

const STATUS_LABELS = {
  pending: 'بانتظار الموافقة',
  awaiting_approval: 'بانتظار الموافقة',
  in_review: 'قيد المراجعة',
  approved: 'تمت الموافقة',
  rejected: 'مرفوض',
  completed: 'مكتمل',
  active: 'نشط',
  cancelled: 'ملغى',
}

function formatDateTime(value) {
  if (!value) return '—'
  try {
    return new Intl.DateTimeFormat('ar-SA', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(value))
  } catch {
    return String(value)
  }
}

function unwrapList(payload) {
  const body = payload ?? {}
  let items = []
  let meta = body.meta ?? {}

  if (Array.isArray(body.data)) {
    items = body.data
  } else if (Array.isArray(body.data?.data)) {
    items = body.data.data
    meta = body.data.meta ?? meta
  } else if (Array.isArray(body)) {
    items = body
  }

  return {
    items,
    meta: {
      current_page: meta.current_page ?? body.current_page ?? body.data?.current_page,
      per_page: meta.per_page ?? body.per_page ?? body.data?.per_page,
      total: meta.total ?? body.total ?? body.data?.total,
      last_page: meta.last_page ?? body.last_page ?? body.data?.last_page,
    },
  }
}

export function getApiErrorMessage(error, fallback = 'تعذر تنفيذ طلب سير العمل.') {
  return resolveApiErrorMessage(error, fallback)
}

export function getWorkflowTypeLabel(type) {
  if (!type) return '—'
  return WORKFLOW_TYPE_LABELS[type] ?? type
}

export function getResourceTypeLabel(type) {
  if (!type) return '—'
  return RESOURCE_TYPE_LABELS[type] ?? type
}

export function getWorkflowStatusLabel(status) {
  if (!status) return '—'
  return STATUS_LABELS[status] ?? status
}

export function isWorkflowPending(status) {
  return status === 'pending' || status === 'awaiting_approval' || status === 'in_review'
}

export function mapWorkflowFromApi(item) {
  if (!item) return null

  const id = item.workflow_id ?? item.id ?? null
  const workflowType = item.workflow_type ?? item.type ?? null
  const resourceType = item.resource_type ?? null
  const resourceId = item.resource_id ?? null
  const status = String(item.status ?? item.workflow_status ?? 'pending').toLowerCase()
  const pending = isWorkflowPending(status)

  return {
    id,
    workflowId: id,
    type: workflowType,
    typeLabel: getWorkflowTypeLabel(workflowType),
    resourceType,
    resourceTypeLabel: getResourceTypeLabel(resourceType),
    resourceId,
    relatedEntity: {
      id: resourceId,
      label: resourceId
        ? `${getResourceTypeLabel(resourceType)}: ${String(resourceId).slice(0, 8)}…`
        : '—',
    },
    description:
      item.description ??
      item.notes ??
      `${getWorkflowTypeLabel(workflowType)} على ${getResourceTypeLabel(resourceType)}`,
    creatorName:
      item.created_by_name ??
      item.initiator_name ??
      item.created_by_user_id ??
      '—',
    status,
    statusLabel: getWorkflowStatusLabel(status),
    createdAt: formatDateTime(item.created_at ?? item.initiated_at),
    updatedAt: formatDateTime(item.updated_at ?? item.approved_at),
    canApprove: pending,
    canReject: pending,
    raw: item,
  }
}

export function mapWorkflowsListFromApi(payload) {
  const { items, meta } = unwrapList(payload)
  const list = Array.isArray(items) ? items.map(mapWorkflowFromApi).filter(Boolean) : []

  return {
    items: list,
    meta: {
      currentPage: meta.current_page ?? 1,
      perPage: meta.per_page ?? list.length,
      total: meta.total ?? list.length,
      lastPage: meta.last_page ?? 1,
    },
  }
}

export function mapWorkflowFormToApi(form) {
  return {
    resource_type: form.resourceType,
    resource_id: form.resourceId,
    workflow_type: form.workflowType,
  }
}

export function buildWorkflowStats(counts = {}) {
  return [
    {
      key: 'total',
      label: 'إجمالي الطلبات',
      value: String(counts.total ?? 0),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'total',
    },
    {
      key: 'pending',
      label: 'بانتظار الموافقة',
      value: String(counts.pending ?? 0),
      iconBg: 'bg-[#FFFBEB]',
      iconColor: 'text-[#D97706]',
      icon: 'pending',
    },
    {
      key: 'approved',
      label: 'معتمدة',
      value: String(counts.approved ?? 0),
      iconBg: 'bg-[#ECFDF5]',
      iconColor: 'text-[#059669]',
      icon: 'approved',
    },
  ]
}
