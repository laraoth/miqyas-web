import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'

const COHORT_TYPE_LABELS = {
  training: 'تدريب',
  batch: 'دفعة',
  department: 'قسم',
}

function formatCohortDate(value) {
  if (!value) return '—'

  try {
    return new Intl.DateTimeFormat('ar-SA', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(value))
  } catch {
    return value
  }
}

export function getCohortTypeLabel(type) {
  return COHORT_TYPE_LABELS[type] ?? type ?? '—'
}

function mapCohortFromApi(item) {
  return {
    id: item?.id ?? null,
    name: item?.cohort_name ?? '—',
    code: item?.cohort_code ?? '—',
    description: item?.cohort_description ?? '—',
    cohortType: item?.cohort_type ?? 'training',
    cohortTypeLabel: getCohortTypeLabel(item?.cohort_type),
    memberCount: item?.member_count ?? 0,
    createdAt: formatCohortDate(item?.created_at),
    updatedAt: formatCohortDate(item?.updated_at),
    status: item?.is_active === false ? 'inactive' : 'active',
    isActive: item?.is_active !== false,
    parentCohortId: item?.parent_cohort_id ?? null,
    hierarchyLevel: item?.hierarchy_level ?? 0,
    cohortAttributes: item?.cohort_attributes ?? null,
    tenantId: item?.tenant_id ?? null,
    createdByUserId: item?.created_by_user_id ?? null,
    memberIds: [],
  }
}

export function mapCohortListFromApi(payload) {
  const items = payload?.data ?? payload ?? []
  return Array.isArray(items) ? items.map(mapCohortFromApi) : []
}

export function mapCohortDetailFromApi(payload) {
  return mapCohortFromApi(payload?.data ?? payload)
}

export function mapCreateFormToApi(form) {
  const payload = {
    cohort_name: form.name.trim(),
    cohort_code: form.code.trim(),
    cohort_type: form.type,
    cohort_description: form.description.trim(),
  }

  if (form.parentCohortId) {
    payload.parent_cohort_id = form.parentCohortId
  }

  return payload
}

export function mapUpdateFormToApi(form) {
  return {
    cohort_name: form.name.trim(),
    cohort_code: form.code.trim(),
    cohort_type: form.type,
    cohort_description: form.description.trim(),
    is_active: form.status === 'active',
  }
}

export function buildGroupStats(groups) {
  const total = groups.length
  const active = groups.filter((group) => group.status === 'active').length
  const totalMembers = groups.reduce((sum, group) => sum + (group.memberCount ?? 0), 0)
  const largest = groups.reduce(
    (max, group) => ((group.memberCount ?? 0) > (max.memberCount ?? 0) ? group : max),
    groups[0] ?? { memberCount: 0, name: '—' },
  )

  return [
    {
      key: 'total',
      label: 'إجمالي المجموعات',
      value: String(total),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'total',
    },
    {
      key: 'active',
      label: 'المجموعات النشطة',
      value: String(active),
      iconBg: 'bg-[#ECFDF5]',
      iconColor: 'text-[#059669]',
      icon: 'active',
    },
    {
      key: 'members',
      label: 'إجمالي الأعضاء',
      value: String(totalMembers),
      iconBg: 'bg-[#FAF5FF]',
      iconColor: 'text-[#9333EA]',
      icon: 'members',
    },
    {
      key: 'largest',
      label: 'أكبر مجموعة',
      value: `${largest.memberCount ?? 0} عضو`,
      iconBg: 'bg-[#FFFBEB]',
      iconColor: 'text-[#D97706]',
      icon: 'largest',
    },
  ]
}

export function getApiErrorMessage(error, fallback = 'حدث خطأ غير متوقع. حاول مرة أخرى.') {
  return resolveApiErrorMessage(error, fallback)
}
