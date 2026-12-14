import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'
import { getRoleCategoryLabel } from '../constants/rolesData.js'

function formatRoleDate(value) {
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

function mapRoleFromApi(item) {
  const isSystemRole = Boolean(item?.is_system_role)
  const isCustomRole = Boolean(item?.is_custom_role ?? item?.is_custom ?? !isSystemRole)

  return {
    id: item?.role_id ?? item?.id ?? null,
    name: item?.role_name ?? '—',
    description: item?.description ?? '',
    category: item?.role_category ?? '',
    categoryLabel: getRoleCategoryLabel(item?.role_category),
    isCustomRole,
    isSystemRole,
    typeLabel: isSystemRole ? 'نظامي' : 'مخصص',
    tenantId: item?.tenant_id ?? null,
    roleMetadata: item?.role_metadata ?? null,
    createdAt: formatRoleDate(item?.created_at),
    updatedAt: formatRoleDate(item?.updated_at),
  }
}

export function mapRoleListFromApi(payload) {
  const items = payload?.data ?? payload ?? []
  return Array.isArray(items) ? items.map(mapRoleFromApi) : []
}

export function mapRoleDetailFromApi(payload) {
  return mapRoleFromApi(payload?.data ?? payload)
}

export function mapCreateRoleFormToApi(form) {
  return {
    role_name: form.name.trim(),
    description: form.description.trim(),
    role_category: form.category.trim(),
    is_custom: true,
  }
}

export function mapUpdateRoleFormToApi(form) {
  return {
    role_name: form.name.trim(),
    description: form.description.trim(),
    role_category: form.category.trim(),
    is_custom: form.isCustomRole !== false,
  }
}

export function buildRoleStats(roles) {
  const total = roles.length
  const system = roles.filter((role) => role.isSystemRole).length
  const custom = roles.filter((role) => !role.isSystemRole).length
  const categories = new Set(roles.map((role) => role.category).filter(Boolean)).size

  return [
    {
      key: 'total',
      label: 'إجمالي الأدوار',
      value: String(total),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'total',
    },
    {
      key: 'system',
      label: 'أدوار النظام',
      value: String(system),
      iconBg: 'bg-[#F1F5F9]',
      iconColor: 'text-[#64748B]',
      icon: 'avg',
    },
    {
      key: 'custom',
      label: 'أدوار مخصصة',
      value: String(custom),
      iconBg: 'bg-[#ECFDF5]',
      iconColor: 'text-[#059669]',
      icon: 'active',
    },
    {
      key: 'categories',
      label: 'التصنيفات',
      value: String(categories),
      iconBg: 'bg-[#FAF5FF]',
      iconColor: 'text-[#9333EA]',
      icon: 'assigned',
    },
  ]
}

export function getApiErrorMessage(error, fallback = 'حدث خطأ غير متوقع. حاول مرة أخرى.') {
  return resolveApiErrorMessage(error, fallback)
}
