import { getUserTypeLabel } from '@/features/identity/constants/identityLabels.js'
import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'
import { USER_STATUS_LABELS } from '../constants/userTypes.js'

function buildUserName(firstName, lastName, email) {
  const fullName = [firstName, lastName].filter(Boolean).join(' ').trim()
  return fullName || email || '—'
}

function formatDateTime(value) {
  if (!value) return '—'

  try {
    return new Intl.DateTimeFormat('ar-SA', {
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

function formatRelativeDateTime(value) {
  if (!value) return 'لم يسجل\nدخول'

  try {
    const date = new Date(value)
    const diffMs = Date.now() - date.getTime()
    const diffMinutes = Math.floor(diffMs / 60000)

    if (diffMinutes < 1) return 'الآن'
    if (diffMinutes < 60) return `منذ ${diffMinutes} دقيقة`

    const diffHours = Math.floor(diffMinutes / 60)
    if (diffHours < 24) return `منذ ${diffHours} ساعة`

    const diffDays = Math.floor(diffHours / 24)
    if (diffDays < 7) return `منذ ${diffDays} يوم`

    return formatDateTime(value)
  } catch {
    return value
  }
}

function mapStatusFromApi(item) {
  const rawStatus = String(item?.status ?? '').toLowerCase()

  if (rawStatus === 'pending' || rawStatus === 'invited') {
    return 'pending'
  }

  if (rawStatus === 'inactive' || rawStatus === 'deactivated' || rawStatus === 'disabled') {
    return 'inactive'
  }

  if (rawStatus === 'active') {
    return 'active'
  }

  return item?.is_active === false ? 'inactive' : 'active'
}

function mapRolesFromApi(item) {
  const roles = Array.isArray(item?.roles)
    ? item.roles.filter(Boolean)
    : item?.role_names?.filter(Boolean) ?? []

  if (roles.length) {
    return roles
  }

  const userTypeLabel = getUserTypeLabel(item?.user_type)
  return userTypeLabel === '—' ? [] : [userTypeLabel]
}

export function mapUserFromApi(item) {
  const firstName = item?.first_name ?? ''
  const lastName = item?.last_name ?? ''
  const userType = item?.user_type ?? null
  const status = mapStatusFromApi(item)
  const externalEmployeeId = item?.external_employee_id ?? null
  const departmentId = item?.department_id ?? null

  return {
    id: item?.id ?? item?.user_id ?? null,
    tenantId: item?.tenant_id ?? null,
    email: item?.email ?? '—',
    firstName,
    lastName,
    name: buildUserName(firstName, lastName, item?.email),
    fullName: buildUserName(firstName, lastName, item?.email),
    phone: item?.phone ?? item?.phone_number ?? '—',
    userType,
    userTypeLabel: getUserTypeLabel(userType),
    role: mapRolesFromApi(item),
    status,
    statusLabel: USER_STATUS_LABELS[status] ?? status,
    isActive: status === 'active',
    externalEmployeeId: externalEmployeeId ?? '—',
    employeeId: externalEmployeeId ?? '—',
    departmentId,
    department: item?.department_name ?? item?.department ?? '—',
    departmentDetail: item?.department_name ?? item?.department ?? '—',
    userAttributes: item?.user_attributes ?? null,
    jobRole: getUserTypeLabel(userType),
    systemRole: mapRolesFromApi(item)[0] ?? getUserTypeLabel(userType),
    accountStatus: USER_STATUS_LABELS[status] ?? '—',
    joinDate: formatDateTime(item?.created_at),
    lastLoginAt: item?.last_login_at ?? null,
    lastSeen: formatRelativeDateTime(item?.last_login_at),
    createdAt: item?.created_at ?? null,
    updatedAt: item?.updated_at ?? null,
  }
}

export function mapUserListFromApi(payload) {
  const items = payload?.data ?? payload ?? []
  return Array.isArray(items) ? items.map(mapUserFromApi) : []
}

export function mapUserDetailFromApi(payload) {
  const user = mapUserFromApi(payload?.data ?? payload)

  return {
    ...user,
    stats: {
      assignedAssessments: '—',
      completedAssessments: '—',
      groupMemberships: '—',
      lastLogin: user.lastSeen.replace('\n', ' '),
    },
    cohorts: [],
    activities: [],
  }
}

export function mapCreateUserFormToApi(form) {
  return {
    email: form.email.trim(),
    password: form.password,
    password_confirmation: form.passwordConfirmation,
    first_name: form.firstName.trim(),
    last_name: form.lastName.trim(),
    user_type: form.userType,
  }
}

export function mapInviteUserFormToApi(form) {
  const payload = {
    email: form.email.trim(),
    first_name: form.firstName.trim(),
    last_name: form.lastName.trim(),
    user_type: form.userType,
  }

  const externalEmployeeId = form.externalEmployeeId?.trim()
  if (externalEmployeeId) {
    payload.external_employee_id = externalEmployeeId
  }

  return payload
}

export function mapUpdateUserFormToApi(form) {
  const status = form.status || 'active'
  const isActive = form.isActive ?? status === 'active'
  const externalEmployeeId = form.externalEmployeeId?.trim()
  const departmentId = form.departmentId?.trim?.()
    ? form.departmentId.trim()
    : form.departmentId || null

  return {
    first_name: form.firstName.trim(),
    last_name: form.lastName.trim(),
    external_employee_id: externalEmployeeId || null,
    user_type: form.userType,
    department_id: departmentId || null,
    user_attributes: form.userAttributes ?? null,
    status,
    is_active: Boolean(isActive),
  }
}

export function mapResetPasswordFormToApi(form) {
  return {
    new_password: form.newPassword,
    new_password_confirmation: form.newPasswordConfirmation,
  }
}

export function buildUsersStats(users) {
  const total = users.length
  const active = users.filter((user) => user.status === 'active').length
  const inactive = users.filter((user) => user.status === 'inactive').length
  const pending = users.filter((user) => user.status === 'pending').length

  return [
    {
      key: 'total',
      label: 'إجمالي المستخدمين',
      value: String(total),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'users',
    },
    {
      key: 'active',
      label: 'المستخدمين\nالنشطين',
      value: String(active),
      iconBg: 'bg-[#ECFDF5]',
      iconColor: 'text-[#059669]',
      icon: 'active',
    },
    {
      key: 'inactive',
      label: 'غير نشط',
      value: String(inactive),
      iconBg: 'bg-[#FFF1F2]',
      iconColor: 'text-[#E11D48]',
      icon: 'inactive',
    },
    {
      key: 'pending',
      label: 'دعوات معلقة',
      value: String(pending),
      iconBg: 'bg-[#FFFBEB]',
      iconColor: 'text-[#D97706]',
      icon: 'pending',
    },
  ]
}

export function extractInviteTokenFromApi(payload) {
  return payload?.invite_token ?? payload?.data?.invite_token ?? null
}

export function extractInviteTokenFromError(error) {
  const raw =
    error?.response?.data?.error?.message ??
    error?.response?.data?.message ??
    ''
  const match = String(raw).match(/Your invitation token:\s*([A-Za-z0-9]+)/i)
  return match?.[1] ?? null
}

export function buildInviteSuccessMessage(email, token, mailFailed = false) {
  const lines = [
    mailFailed
      ? 'الدعوة اتنشأت، بس السيرفر ما قدر يبعت الإيميل (مشكلة صلاحيات اللوج على الباك اند).'
      : 'تم إنشاء الدعوة.',
    `البريد: ${email}`,
  ]

  if (token) {
    lines.push(`توكن التفعيل: ${token}`)
    lines.push('افتحي /accept-invite والصقي البريد والتوكن، بعدين عيّني كلمة مرور.')
  }

  return lines.join('\n')
}

export function getApiErrorMessage(error, fallback = 'حدث خطأ غير متوقع. حاول مرة أخرى.') {
  return resolveApiErrorMessage(error, fallback)
}
