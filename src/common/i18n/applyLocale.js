export const LOCALE_STORAGE_KEY = 'eae-locale'

export const DEFAULT_LOCALE = 'ar'

export const LOCALE_OPTIONS = [
  {
    value: 'ar',
    nativeLabel: 'العربية',
    code: 'ar',
  },
  {
    value: 'en',
    nativeLabel: 'English',
    code: 'en',
  },
]

export function normalizeLocale(value) {
  return value === 'en' ? 'en' : DEFAULT_LOCALE
}

export function getLocaleDirection(locale) {
  return normalizeLocale(locale) === 'ar' ? 'rtl' : 'ltr'
}

export function getLocaleBcp47(locale) {
  return normalizeLocale(locale) === 'ar' ? 'ar-SA' : 'en-GB'
}

import { getBrandName } from '@/common/brand/brand.js'

export function applyDocumentLocale(locale) {
  if (typeof document === 'undefined') return

  const normalized = normalizeLocale(locale)
  const direction = getLocaleDirection(normalized)

  document.documentElement.lang = normalized
  document.documentElement.dir = direction
  document.documentElement.dataset.locale = normalized
  document.title = getBrandName(normalized)
}
