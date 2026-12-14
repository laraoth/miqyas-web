export const AUTH_TYPES = {
  SUPER_ADMIN: 'super_admin',
  TENANT_ADMIN: 'tenant_admin',
  EVALUATOR: 'evaluator',
  PROCTOR: 'proctor',
  EXAMINEE: 'examinee',
}

export const DASHBOARD_ROUTES = {
  [AUTH_TYPES.SUPER_ADMIN]: '/super-admin/organizations',
  [AUTH_TYPES.TENANT_ADMIN]: '/tenant-admin',
  [AUTH_TYPES.EVALUATOR]: '/evaluator/dashboard',
  [AUTH_TYPES.PROCTOR]: '/proctor',
  [AUTH_TYPES.EXAMINEE]: '/candidate',
}

const ROLE_ALIASES = {
  super_admin: AUTH_TYPES.SUPER_ADMIN,
  'super-admin': AUTH_TYPES.SUPER_ADMIN,
  central_admin: AUTH_TYPES.SUPER_ADMIN,
  tenant_admin: AUTH_TYPES.TENANT_ADMIN,
  'tenant-admin': AUTH_TYPES.TENANT_ADMIN,
  admin: AUTH_TYPES.TENANT_ADMIN,
  evaluator: AUTH_TYPES.EVALUATOR,
  'technical evaluator': AUTH_TYPES.EVALUATOR,
  technical_evaluator: AUTH_TYPES.EVALUATOR,
  proctor: AUTH_TYPES.PROCTOR,
  live_proctor: AUTH_TYPES.PROCTOR,
  proctoring: AUTH_TYPES.PROCTOR,
  examinee: AUTH_TYPES.EXAMINEE,
  candidate: AUTH_TYPES.EXAMINEE,
  'candidate role': AUTH_TYPES.EXAMINEE,
  testuser: AUTH_TYPES.EXAMINEE,
}

function roleToken(value) {
  if (!value) return null
  if (typeof value === 'string') return value
  return value.role_name ?? value.name ?? value.slug ?? value.key ?? null
}

export function normalizeAuthType(role) {
  if (!role) return null
  const key = String(roleToken(role) ?? '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '_')
  return ROLE_ALIASES[key] ?? ROLE_ALIASES[key.replace(/_/g, '-')] ?? key
}

export function resolveUserAuthType(user) {
  if (!user) return null

  const candidates = [
    user.role,
    user.userType,
    user.type,
    user.auth_type,
    user.dashboard_type,
    ...(Array.isArray(user.roles) ? user.roles : []),
  ]

  for (const candidate of candidates) {
    const authType = normalizeAuthType(candidate)
    if (authType && DASHBOARD_ROUTES[authType]) {
      return authType
    }
  }

  return null
}

export function resolvePostLoginRedirect(user) {
  if (user?.scope === 'central') {
    return DASHBOARD_ROUTES[AUTH_TYPES.SUPER_ADMIN]
  }

  const authType = resolveUserAuthType(user)
  return DASHBOARD_ROUTES[authType] ?? '/tenant-admin'
}
