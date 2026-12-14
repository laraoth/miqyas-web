import { useCallback } from 'react'
import { useLocaleStore } from '@/store/useLocaleStore.js'
import { t as translate } from './t.js'

export function useT() {
  const locale = useLocaleStore((state) => state.locale)

  return useCallback((key, vars) => translate(key, vars, locale), [locale])
}

export function useLocale() {
  return useLocaleStore((state) => state.locale)
}
