import { AUTH_TYPES } from '../constants/authTypes.js'
import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'

function inferTenantRole(email) {
  const normalizedEmail = email.trim().toLowerCase()

  if (normalizedEmail.includes('evaluator')) {
    return AUTH_TYPES.EVALUATOR
  }

  if (normalizedEmail.includes('proctor')) {
    return AUTH_TYPES.PROCTOR
  }

  if (normalizedEmail.includes('candidate') || normalizedEmail.includes('examinee')) {
    return AUTH_TYPES.EXAMINEE
  }

  return AUTH_TYPES.TENANT_ADMIN
}

export function mapTenantLoginFromApi(payload, email) {
  const data = payload?.data ?? payload

  return {
    token: data?.token ?? null,
    sessionId: data?.session_id ?? null,
    scope: 'tenant',
    requiresMfa: Boolean(data?.mfa_required),
    mfaToken: data?.mfa_token ?? null,
    permissions: data?.permissions ?? [],
    user: {
      id: data?.user_id ?? null,
      email,
      role: inferTenantRole(email),
      scope: 'tenant',
      sessionId: data?.session_id ?? null,
      authenticatedAt: data?.authenticated_at ?? null,
      status: data?.status ?? null,
    },
  }
}

export function getAuthApiErrorMessage(error, fallback = 'حدث خطأ غير متوقع. حاول مرة أخرى.') {
  return resolveApiErrorMessage(error, fallback)
}

export function mapForgotPasswordFormToApi(form) {
  return {
    email: form.email.trim(),
  }
}

export function mapForgotPasswordFromApi(payload) {
  const data = payload?.data ?? payload
  return {
    message:
      data?.message ??
      'إذا كان الحساب موجوداً، ستصلك رسالة بريد إلكتروني لإعادة تعيين كلمة المرور.',
  }
}

export function mapResetPasswordFormToApi(form) {
  return {
    email: form.email.trim(),
    token: form.token.trim(),
    password: form.password,
    password_confirmation: form.passwordConfirmation,
  }
}

export function mapAcceptInviteFormToApi(form) {
  return {
    email: form.email.trim(),
    token: form.token.trim(),
    password: form.password,
    password_confirmation: form.passwordConfirmation,
  }
}

export function mapAcceptInviteFromApi(payload, email) {
  const data = payload?.data ?? payload

  return {
    token: data?.token ?? null,
    sessionId: data?.session_id ?? null,
    scope: 'tenant',
    user: {
      id: data?.user_id ?? null,
      email,
      role: inferTenantRole(email),
      scope: 'tenant',
      sessionId: data?.session_id ?? null,
      status: data?.status ?? null,
      tenantId: data?.tenant_id ?? null,
    },
  }
}

export function mapRefreshFromApi(payload) {
  const data = payload?.data ?? payload

  return {
    token: data?.token ?? null,
    sessionId: data?.session_id ?? null,
  }
}

export function mapCentralLoginFromApi(payload) {
  const data = payload?.data ?? payload
  const firstName = data?.first_name ?? ''
  const lastName = data?.last_name ?? ''

  return {
    token: data?.token ?? null,
    sessionId: null,
    scope: 'central',
    requiresMfa: false,
    mfaToken: null,
    permissions: data?.permissions ?? [],
    user: {
      id: data?.admin_user_id ?? null,
      email: data?.email ?? null,
      firstName,
      lastName,
      name: [firstName, lastName].filter(Boolean).join(' ') || data?.email,
      role: AUTH_TYPES.SUPER_ADMIN,
      scope: 'central',
    },
  }
}
