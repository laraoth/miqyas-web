import { useEffect } from 'react'
import { applyDocumentLocale } from './applyLocale.js'
import { useLocaleStore } from '@/store/useLocaleStore.js'

export default function LocaleSync() {
  const locale = useLocaleStore((state) => state.locale)

  useEffect(() => {
    applyDocumentLocale(locale)
  }, [locale])

  return null
}
