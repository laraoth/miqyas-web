import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  getLocaleDirection,
  normalizeLocale,
} from '@/common/i18n/applyLocale.js'
import { useUIStore } from './useUIStore.js'

export const useLocaleStore = create(
  persist(
    (set) => ({
      locale: DEFAULT_LOCALE,
      setLocale: (locale) => {
        const next = normalizeLocale(locale)
        const direction = getLocaleDirection(next)
        set({ locale: next })
        useUIStore.getState().setLocale(next)
        useUIStore.getState().setDirection(direction)
      },
    }),
    {
      name: LOCALE_STORAGE_KEY,
      partialize: (state) => ({ locale: normalizeLocale(state.locale) }),
    },
  ),
)
