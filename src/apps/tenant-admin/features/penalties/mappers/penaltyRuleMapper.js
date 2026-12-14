import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'

function formatRuleDate(value) {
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

function readDescription(item) {
  const metadata = item?.penalty_metadata

  if (metadata && typeof metadata === 'object' && metadata.description) {
    return String(metadata.description)
  }

  return ''
}

function mapPenaltyRuleFromApi(item) {
  const isActive = item?.is_active !== false

  return {
    id: item?.penalty_rule_id ?? item?.id ?? null,
    name: item?.penalty_name ?? '—',
    violationType: item?.trigger_condition ?? '',
    penaltyType: item?.penalty_type ?? 'warning',
    points: Number(item?.penalty_points ?? 0),
    percentage: Number(item?.penalty_percentage ?? 0),
    description: readDescription(item),
    status: isActive ? 'active' : 'inactive',
    isActive,
    isCumulative: Boolean(item?.is_cumulative),
    triggerParameters: item?.trigger_parameters ?? null,
    penaltyMetadata: item?.penalty_metadata ?? null,
    createdAt: formatRuleDate(item?.created_at),
  }
}

export function mapPenaltyRuleListFromApi(payload) {
  const items = payload?.data ?? payload ?? []
  return Array.isArray(items) ? items.map(mapPenaltyRuleFromApi) : []
}

export function mapPenaltyRuleDetailFromApi(payload) {
  return mapPenaltyRuleFromApi(payload?.data ?? payload)
}

export function mapCreateRuleFormToApi(form) {
  return {
    penalty_name: form.name.trim(),
    penalty_type: form.penaltyType,
    trigger_condition: form.violationType,
    penalty_points: Number(form.points) || 0,
    penalty_percentage: Number(form.percentage) || 0,
    is_cumulative: Boolean(form.isCumulative),
    is_active: form.status === 'active',
    penalty_metadata: {
      description: form.description?.trim() ?? '',
    },
  }
}

export function mapUpdateRuleFormToApi(form) {
  return mapCreateRuleFormToApi(form)
}

export function buildPenaltyStats(rules) {
  const totalRules = rules.length
  const activeRules = rules.filter((item) => item.status === 'active').length
  const inactiveRules = rules.filter((item) => item.status !== 'active').length
  const pointsRules = rules.filter((item) => Number(item.points) > 0).length

  return [
    {
      key: 'total',
      label: 'إجمالي قواعد العقوبات',
      value: String(totalRules),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'total',
    },
    {
      key: 'active',
      label: 'القواعد النشطة',
      value: String(activeRules),
      iconBg: 'bg-[#ECFDF5]',
      iconColor: 'text-[#059669]',
      icon: 'active',
    },
    {
      key: 'inactive',
      label: 'القواعد غير النشطة',
      value: String(inactiveRules),
      iconBg: 'bg-[#F1F5F9]',
      iconColor: 'text-[#64748B]',
      icon: 'voided',
    },
    {
      key: 'points',
      label: 'قواعد بخصم نقاط',
      value: String(pointsRules),
      iconBg: 'bg-[#FFF1F2]',
      iconColor: 'text-[#BE123C]',
      icon: 'applied',
    },
  ]
}

export function getApiErrorMessage(error, fallback = 'حدث خطأ غير متوقع. حاول مرة أخرى.') {
  return resolveApiErrorMessage(error, fallback)
}
