import { DEFAULT_SECURITY_SETTINGS } from '../constants/securityPoliciesData.js'
import { resolveApiErrorMessage } from '@/common/utils/apiErrorMessage.js'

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

export function mapPoliciesFromApi(payload) {
  const data = payload?.data ?? payload

  return {
    policyId: data?.policy_id ?? null,
    minPasswordLength: data?.password_min_length ?? DEFAULT_SECURITY_SETTINGS.minPasswordLength,
    requireUppercase:
      data?.password_require_uppercase ?? DEFAULT_SECURITY_SETTINGS.requireUppercase,
    requireLowercase:
      data?.password_require_lowercase ?? DEFAULT_SECURITY_SETTINGS.requireLowercase,
    requireNumbers: data?.password_require_numbers ?? DEFAULT_SECURITY_SETTINGS.requireNumbers,
    requireSpecialChars:
      data?.password_require_special_chars ?? DEFAULT_SECURITY_SETTINGS.requireSpecialChars,
    mfaForAllUsers: data?.mfa_enabled ?? DEFAULT_SECURITY_SETTINGS.mfaForAllUsers,
    sessionTimeoutMinutes:
      data?.session_timeout_minutes ?? DEFAULT_SECURITY_SETTINGS.sessionTimeoutMinutes,
    allowConcurrentSessions:
      data?.allow_concurrent_sessions ?? DEFAULT_SECURITY_SETTINGS.allowConcurrentSessions,
    maxFailedLoginAttempts:
      data?.max_failed_login_attempts ?? DEFAULT_SECURITY_SETTINGS.maxFailedLoginAttempts,
    lockoutDurationMinutes:
      data?.lockout_duration_minutes ?? DEFAULT_SECURITY_SETTINGS.lockoutDurationMinutes,
    lastUpdated: formatDateTime(data?.updated_at),
  }
}

export function mapPoliciesFormToApi(form) {
  return {
    mfa_enabled: form.mfaForAllUsers,
    password_min_length: form.minPasswordLength,
    password_require_uppercase: form.requireUppercase,
    password_require_lowercase: form.requireLowercase,
    password_require_numbers: form.requireNumbers,
    password_require_special_chars: form.requireSpecialChars,
    session_timeout_minutes: form.sessionTimeoutMinutes,
    allow_concurrent_sessions: form.allowConcurrentSessions,
    max_failed_login_attempts: form.maxFailedLoginAttempts,
    lockout_duration_minutes: form.lockoutDurationMinutes,
  }
}

export const POLICY_COMPARABLE_FIELDS = [
  'minPasswordLength',
  'requireUppercase',
  'requireLowercase',
  'requireNumbers',
  'requireSpecialChars',
  'mfaForAllUsers',
  'sessionTimeoutMinutes',
  'allowConcurrentSessions',
  'maxFailedLoginAttempts',
  'lockoutDurationMinutes',
]

export function policiesEqual(a, b) {
  if (!a || !b) return false
  return POLICY_COMPARABLE_FIELDS.every((field) => a[field] === b[field])
}

export function getApiErrorMessage(error, fallback = 'حدث خطأ غير متوقع. حاول مرة أخرى.') {
  return resolveApiErrorMessage(error, fallback)
}
