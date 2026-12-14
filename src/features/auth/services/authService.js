import { ENDPOINTS } from '@/common/constants/endpoints.js'
import { CENTRAL_REQUEST_CONFIG, post } from '@/common/services/apiClient.js'
import { isMockAuthEnabled } from '../constants/mockUsers.js'
import {
  mapAcceptInviteFormToApi,
  mapAcceptInviteFromApi,
  mapCentralLoginFromApi,
  mapForgotPasswordFormToApi,
  mapForgotPasswordFromApi,
  mapRefreshFromApi,
  mapResetPasswordFormToApi,
  mapTenantLoginFromApi,
} from '../mappers/authMapper.js'
import { mockLogin } from './mockAuthService.js'

const REMEMBER_EMAIL_KEY = 'eae-remember-email'

function logLoginSuccess(scope, result) {
  if (!import.meta.env.DEV) return

  console.info(`[Auth] ✓ Login successful (${scope})`, {
    userId: result.user?.id,
    email: result.user?.email,
    role: result.user?.role,
    tokenStored: Boolean(result.token),
    mfaRequired: result.requiresMfa,
  })
}

export async function loginTenant(credentials) {
  const response = await post(ENDPOINTS.TENANT.AUTH.LOGIN, {
    email: credentials.email,
    password: credentials.password,
  })

  return mapTenantLoginFromApi(response.data, credentials.email)
}

export async function loginCentral(credentials) {
  const response = await post(
    ENDPOINTS.CENTRAL.AUTH.LOGIN,
    {
      email: credentials.email,
      password: credentials.password,
    },
    CENTRAL_REQUEST_CONFIG,
  )

  return mapCentralLoginFromApi(response.data)
}

function looksLikeCentralAdmin(email) {
  return String(email ?? '')
    .trim()
    .toLowerCase()
    .includes('superadmin')
}

export async function login(credentials) {
  if (isMockAuthEnabled()) {
    return mockLogin(credentials)
  }

  if (looksLikeCentralAdmin(credentials.email)) {
    const centralResult = await loginCentral(credentials)
    logLoginSuccess('central', centralResult)
    return centralResult
  }

  try {
    const tenantResult = await loginTenant(credentials)
    logLoginSuccess('tenant', tenantResult)
    return tenantResult
  } catch (tenantError) {
    const status = tenantError?.response?.status
    const canTryCentral = !status || [401, 403, 404, 422].includes(status)

    if (!canTryCentral) {
      throw tenantError
    }

    const centralResult = await loginCentral(credentials)
    logLoginSuccess('central', centralResult)
    return centralResult
  }
}

export function saveRememberedEmail(email) {
  localStorage.setItem(REMEMBER_EMAIL_KEY, email)
}

export function getRememberedEmail() {
  return localStorage.getItem(REMEMBER_EMAIL_KEY) ?? ''
}

export function clearRememberedEmail() {
  localStorage.removeItem(REMEMBER_EMAIL_KEY)
}

export async function verifyMfa(payload) {
  const response = await post(ENDPOINTS.TENANT.AUTH.MFA_VERIFY, payload)
  return mapTenantLoginFromApi(response.data)
}

export async function forgotPassword(form) {
  const response = await post(
    ENDPOINTS.TENANT.AUTH.PASSWORD_FORGOT,
    mapForgotPasswordFormToApi(form),
  )
  return mapForgotPasswordFromApi(response.data)
}

export async function resetPassword(form) {
  await post(ENDPOINTS.TENANT.AUTH.PASSWORD_RESET, mapResetPasswordFormToApi(form))
}

export async function acceptInvite(form) {
  const response = await post(
    ENDPOINTS.TENANT.AUTH.ACCEPT_INVITE,
    mapAcceptInviteFormToApi(form),
  )
  return mapAcceptInviteFromApi(response.data, form.email.trim())
}

export async function refreshAuthToken(sessionId) {
  const response = await post(ENDPOINTS.TENANT.AUTH.REFRESH, {
    session_id: sessionId,
  })
  return mapRefreshFromApi(response.data)
}

export async function logoutTenant(sessionId) {
  const body = sessionId ? { session_id: sessionId } : {}
  await post(ENDPOINTS.TENANT.AUTH.LOGOUT, body)
}

// Backward-compatible alias used by older imports.
export function normalizeLoginResponse(data) {
  if (data?.scope === 'central' || data?.user?.scope === 'central') {
    return mapCentralLoginFromApi(data)
  }

  return mapTenantLoginFromApi(data, data?.user?.email ?? '')
}
