import { useEffect } from 'react'
import { applyDocumentTheme } from './applyTheme.js'
import { useThemeStore } from '@/store/useThemeStore.js'

export default function ThemeSync() {
  const theme = useThemeStore((state) => state.theme)

  useEffect(() => {
    applyDocumentTheme(theme)

    if (theme !== 'system' || typeof window === 'undefined') return undefined

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = () => applyDocumentTheme('system')
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [theme])

  return null
}
