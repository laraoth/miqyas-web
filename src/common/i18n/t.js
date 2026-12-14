import { useLocaleStore } from '@/store/useLocaleStore.js'
import { DEFAULT_LOCALE, normalizeLocale } from './applyLocale.js'
import { messages } from './messages.js'

export function getLocale() {
  return normalizeLocale(useLocaleStore.getState().locale)
}

function interpolate(text, vars) {
  if (!vars) return text
  return Object.entries(vars).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value ?? '')),
    text,
  )
}

export function t(key, vars, locale = getLocale()) {
  const dict = messages[normalizeLocale(locale)] ?? messages[DEFAULT_LOCALE]
  const value = dict[key] ?? messages[DEFAULT_LOCALE][key] ?? key
  return interpolate(value, vars)
}
