import { getLocaleBcp47 } from '@/common/i18n/applyLocale.js'
import { getLocale, t } from '@/common/i18n/t.js'
import { normalizeAuthType } from '@/features/auth/constants/authTypes.js'
import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'
import { getUserTypeLabel } from '../constants/identityLabels.js'

function buildFullName(firstName, lastName, email) {
  const name = [firstName, lastName].filter(Boolean).join(' ').trim()
  return name || email || '—'
}

function formatDateTime(value) {
  if (!value) return '—'

  try {
    return new Intl.DateTimeFormat(getLocaleBcp47(getLocale()), {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(value))
  } catch {
    return value
  }
}

export function mapUserTypeToRole(userType) {
  return normalizeAuthType(userType) ?? userType
}

export function mapCentralUserToProfile(user) {
  const firstName = user?.firstName ?? ''
  const lastName = user?.lastName ?? ''
  const email = user?.email ?? '—'

  return {
    id: user?.id ?? null,
    email,
    firstName,
    lastName,
    name: buildFullName(firstName, lastName, email),
    userType: user?.role ?? 'super_admin',
    userTypeLabel: getUserTypeLabel(user?.role ?? 'super_admin'),
    role: user?.role ?? 'super_admin',
    scope: user?.scope ?? 'central',
    readOnly: true,
  }
}

export function mapProfileFromApi(payload) {
  const data = payload?.data ?? payload
  const firstName = data?.first_name ?? ''
  const lastName = data?.last_name ?? ''
  const userType = data?.user_type ?? null

  return {
    id: data?.id ?? null,
    tenantId: data?.tenant_id ?? null,
    email: data?.email ?? '—',
    firstName,
    lastName,
    name: buildFullName(firstName, lastName, data?.email),
    externalEmployeeId: data?.external_employee_id ?? '',
    userType,
    userTypeLabel: getUserTypeLabel(userType),
    role: mapUserTypeToRole(userType),
    departmentId: data?.department_id ?? null,
    status: data?.status ?? '—',
    isActive: data?.is_active !== false,
    lastLoginAt: formatDateTime(data?.last_login_at),
    createdAt: formatDateTime(data?.created_at),
    updatedAt: formatDateTime(data?.updated_at),
  }
}

export function mapProfileFormToApi(form) {
  return {
    first_name: form.firstName.trim(),
    last_name: form.lastName.trim(),
    external_employee_id: form.externalEmployeeId.trim(),
  }
}

export function mapPermissionsFromApi(payload) {
  const data = payload?.data ?? payload

  return {
    permissions: data?.permissions ?? [],
    roles: data?.roles ?? [],
  }
}

export function groupPermissions(permissions) {
  const groups = {}

  for (const permission of permissions) {
    const [groupKey] = permission.split('.')
    if (!groups[groupKey]) {
      groups[groupKey] = []
    }
    groups[groupKey].push(permission)
  }

  return Object.entries(groups)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, items]) => ({
      key,
      permissions: items.sort(),
    }))
}

export function mapSessionFromApi(item) {
  return {
    id: item?.session_id ?? item?.id ?? null,
    state: item?.session_state ?? 'unknown',
    ipAddress: item?.ip_address ?? '—',
    userAgent: item?.user_agent ?? '—',
    loginAt: formatDateTime(item?.login_at),
    lastActivityAt: formatDateTime(item?.last_activity_at),
    deviceType: item?.device_type ?? '—',
    browserName: item?.browser_name ?? null,
    osName: item?.os_name ?? null,
    isActive: item?.session_state === 'active',
  }
}

export function mapSessionListFromApi(payload) {
  const items = payload?.data ?? payload ?? []
  return Array.isArray(items) ? items.map(mapSessionFromApi) : []
}

export function mergeLoginUserWithProfile(loginUser, profile, roles = []) {
  return {
    ...loginUser,
    id: profile.id ?? loginUser?.id,
    email: profile.email ?? loginUser?.email,
    firstName: profile.firstName,
    lastName: profile.lastName,
    name: profile.name,
    role: profile.role ?? loginUser?.role,
    userType: profile.userType,
    userTypeLabel: profile.userTypeLabel,
    externalEmployeeId: profile.externalEmployeeId,
    status: profile.status,
    lastLoginAt: profile.lastLoginAt,
    roles: roles.length ? roles : (loginUser?.roles ?? []),
    scope: 'tenant',
  }
}

export function getApiErrorMessage(error, fallback) {
  return resolveApiErrorMessage(error, fallback ?? t('errors.unexpected'))
}
