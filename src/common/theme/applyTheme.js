export const THEME_STORAGE_KEY = 'eae-theme'

export const THEME_OPTIONS = [{ value: 'light' }, { value: 'dark' }, { value: 'system' }]

export function resolveIsDark(theme) {
  if (theme === 'dark') return true
  if (theme === 'light') return false
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function applyDocumentTheme(theme) {
  if (typeof document === 'undefined') return

  const isDark = resolveIsDark(theme)
  document.documentElement.classList.toggle('dark', isDark)
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light'
  document.documentElement.style.colorScheme = isDark ? 'dark' : 'light'
}
