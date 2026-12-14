import { getLocale, t } from '@/common/i18n/t.js'

const TECHNICAL_PATTERNS = [
  /laravel\.log/i,
  /permission denied/i,
  /failed to open stream/i,
  /<!doctype html/i,
  /<html[\s>]/i,
  /stack trace/i,
  /vendor[\\/]laravel/i,
  /context:\s*\{/i,
  /content-type:\s*multipart/i,
  /mime-version:/i,
  /sqlstate/i,
  /integrity constraint/i,
  /syntax error/i,
  /exception/i,
  /undefined (variable|index|offset)/i,
]

const MAX_USER_MESSAGE_LENGTH = 280

const ERROR_CODE_KEYS = {
  unauthenticated: 'errors.unauthenticated',
  unauthorized: 'errors.unauthorized',
  forbidden: 'errors.unauthorized',
  not_found: 'errors.not_found',
  validation_failed: 'errors.validation_failed',
  user_already_exists: 'errors.user_already_exists',
  result_not_finalized: 'errors.result_not_finalized',
  result_not_ready: 'errors.result_not_ready',
  already_published: 'errors.already_published',
  exam_already_published: 'errors.exam_already_published',
  exam_not_published: 'errors.exam_not_published',
  conflict: 'errors.conflict',
  rate_limited: 'errors.rate_limited',
  invalid_credentials: 'errors.invalid_credentials',
  invalid_status: 'errors.invalid_status',
}

function errorCodeMessage(code) {
  const key = ERROR_CODE_KEYS[code]
  return key ? t(key) : null
}

const KNOWN_BUSINESS_ERRORS = [
  {
    pattern: /Duplicate entry .+ for key 'users\.users_external_employee_id_unique'/i,
    key: 'errors.duplicateEmployee',
  },
  {
    pattern: /Duplicate entry .+ for key 'users\.users_email_unique'/i,
    key: 'errors.duplicateEmail',
  },
  {
    pattern: /chillerlan\\QRCode|Class .+QRCode.+ not found/i,
    key: 'errors.certificateQrMissing',
  },
  {
    pattern: /unauthenticated/i,
    key: 'errors.unauthenticated',
  },
  {
    pattern: /result_not_finalized/i,
    key: 'errors.result_not_finalized',
  },
  {
    pattern: /result_not_ready/i,
    key: 'errors.result_not_ready',
  },
  {
    pattern: /user_already_exists/i,
    key: 'errors.user_already_exists',
  },
  {
    pattern: /invalid credentials|these credentials do not match/i,
    key: 'errors.invalid_credentials',
  },
  {
    pattern: /the given data was invalid/i,
    key: 'errors.validation_failed',
  },
  {
    pattern: /League\\Csv\\Reader/i,
    key: 'errors.csvUnavailable',
  },
  {
    pattern: /too many attempts/i,
    key: 'errors.tooManyAttempts',
  },
]

function isTechnicalMessage(message) {
  if (typeof message !== 'string') return true

  const trimmed = message.trim()
  if (!trimmed) return true
  if (trimmed.length > MAX_USER_MESSAGE_LENGTH) return true

  return TECHNICAL_PATTERNS.some((pattern) => pattern.test(trimmed))
}

function looksEnglish(message) {
  const letters = message.replace(/[^A-Za-z\u0600-\u06FF]/g, '')
  if (!letters) return false
  const latin = (letters.match(/[A-Za-z]/g) || []).length
  return latin / letters.length > 0.55
}

function extractKnownBusinessError(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return null

  for (const entry of KNOWN_BUSINESS_ERRORS) {
    if (entry.pattern.test(raw)) return t(entry.key)
  }

  return null
}

function readErrorCode(error) {
  const payload = error?.response?.data?.error
  if (typeof payload === 'object') return payload?.code ?? null
  return error?.response?.data?.code ?? null
}

function readRawApiMessage(error) {
  const data = error?.response?.data
  const apiErrorPayload = data?.error
  return (
    (typeof apiErrorPayload === 'object' ? apiErrorPayload?.message : apiErrorPayload) ??
    data?.message ??
    null
  )
}

function readValidationMap(error) {
  const data = error?.response?.data
  const fromError = data?.error?.fields
  const fromErrors = data?.errors
  const source =
    fromError && typeof fromError === 'object'
      ? fromError
      : fromErrors && typeof fromErrors === 'object'
        ? fromErrors
        : null

  if (!source) return null

  const entries = Object.entries(source).filter(([, value]) => value != null)
  if (entries.length === 0) return null
  return Object.fromEntries(entries)
}

function fieldLabel(field) {
  const key = String(field ?? '')
    .split('.')
    .pop()
  const translationKey = `field.${key}`
  const label = t(translationKey)
  if (label !== translationKey) return label
  const fallback = t(`field.${field}`)
  return fallback !== `field.${field}` ? fallback : null
}

function translateValidationText(raw, field) {
  const text = String(raw ?? '').trim()
  if (!text) return null

  const known = extractKnownBusinessError(text)
  if (known) return known

  const label = fieldLabel(field)
  const named = label ? `«${label}»` : t('errors.thisField')

  if (/already been taken|has already been taken/i.test(text)) {
    return t('errors.fieldTaken', { field: named })
  }
  if (/is required|field is required/i.test(text)) {
    return t('errors.fieldRequired', { field: named })
  }
  if (/must be a valid email/i.test(text)) {
    return t('errors.validEmail')
  }
  if (/must be a valid uuid|must be a uuid/i.test(text)) {
    return t('errors.fieldInvalid', { field: named })
  }
  if (/the selected .+ is invalid|is invalid/i.test(text)) {
    return t('errors.fieldInvalidChoice', { field: named })
  }
  if (/must be at least (\d+)/i.test(text)) {
    const min = text.match(/must be at least (\d+)/i)?.[1]
    return t('errors.fieldTooShort', {
      field: named,
      min: min ? t('errors.minHint', { n: min }) : '',
    })
  }
  if (/may not be greater than (\d+)/i.test(text)) {
    const max = text.match(/may not be greater than (\d+)/i)?.[1]
    return t('errors.fieldTooLong', {
      field: named,
      max: max ? t('errors.maxHint', { n: max }) : '',
    })
  }
  if (/must be an? integer|must be a number/i.test(text)) {
    return t('errors.fieldNumber', { field: named })
  }
  if (/must be a string/i.test(text)) {
    return t('errors.fieldInvalid', { field: named })
  }
  if (/confirmation.*match|does not match/i.test(text)) {
    return t('errors.passwordConfirmMismatch')
  }
  if (/must be a file|must be a file of type/i.test(text)) {
    return t('errors.fileType')
  }

  if (!looksEnglish(text) && !isTechnicalMessage(text)) {
    return text
  }

  return label ? t('errors.reviewField', { field: named }) : null
}

function formatValidationMessage(error) {
  const map = readValidationMap(error)
  if (!map) return null

  const messages = Object.entries(map)
    .map(([field, value]) => {
      const first = Array.isArray(value) ? value[0] : value
      return translateValidationText(first, field)
    })
    .filter(Boolean)

  if (messages.length === 0) {
    return errorCodeMessage('validation_failed')
  }

  return [...new Set(messages)].slice(0, 3).join(' ')
}

function clarifyFallback(fallback) {
  const text = String(fallback || '').trim()
  if (!text) return t('errors.unexpected')
  if (getLocale() === 'en' && /[\u0600-\u06FF]/.test(text)) {
    return t('errors.unexpected')
  }
  if (/حاول|حدّث الصفحة|تأكد أن|تواصل مع/.test(text)) return text

  const trimmed = text.replace(/[.。]+$/, '')
  if (/^تعذر تحميل|^تعذر جلب|^تعذر العثور/.test(trimmed)) {
    return `${trimmed}. حدّث الصفحة أو حاول مرة أخرى.`
  }
  if (/^تعذر/.test(trimmed)) {
    return `${trimmed}. تحقق من البيانات وحاول مرة أخرى.`
  }
  if (trimmed === 'حدث خطأ غير متوقع') {
    return t('errors.unexpected')
  }
  return text.endsWith('.') ? text : `${text}.`
}

function statusFallback(status, fallback) {
  if (status === 401) return errorCodeMessage('unauthenticated')
  if (status === 403) return errorCodeMessage('unauthorized')
  if (status === 404) {
    return /حدث خطأ غير متوقع|unexpected error/i.test(fallback)
      ? errorCodeMessage('not_found')
      : t('errors.notFoundSuffix', { fallback })
  }
  if (status === 409) return errorCodeMessage('conflict')
  if (status === 422) return errorCodeMessage('validation_failed')
  if (status === 429) return errorCodeMessage('rate_limited')
  if (status >= 500) {
    return /حدث خطأ غير متوقع|unexpected error/i.test(fallback)
      ? t('errors.server')
      : t('errors.serverSuffix', { fallback })
  }
  return fallback
}

export function resolveApiErrorMessage(error, fallback) {
  const safeFallback = clarifyFallback(fallback ?? t('errors.unexpected'))

  if (!error?.response) {
    if (error?.code === 'ECONNABORTED') {
      return t('errors.timeout')
    }
    return t('auth.serverUnreachable')
  }

  const code = String(readErrorCode(error) ?? '')
    .trim()
    .toLowerCase()
  if (code && errorCodeMessage(code)) {
    return errorCodeMessage(code)
  }

  const validationMessage = formatValidationMessage(error)
  if (validationMessage) return validationMessage

  const raw = readRawApiMessage(error)
  const known = extractKnownBusinessError(raw)
  if (known) return known

  const status = error.response.status
  const statusMessage = statusFallback(status, safeFallback)

  if (status === 422 || status === 401 || status === 403 || status >= 500) {
    return statusMessage
  }

  if (raw && !isTechnicalMessage(String(raw)) && !looksEnglish(String(raw))) {
    return String(raw).trim()
  }

  if (raw && looksEnglish(String(raw))) {
    const translated = translateValidationText(raw)
    if (translated) return translated
  }

  return statusMessage || safeFallback
}
