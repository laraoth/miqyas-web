import { create } from 'zustand'

const initialState = {
  sidebarOpen: false,
  locale: 'ar',
  direction: 'rtl',
}

export const useUIStore = create((set) => ({
  ...initialState,

  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

  setLocale: (locale) => set({ locale }),

  setDirection: (direction) => set({ direction }),

  resetUI: () => set({ ...initialState }),
}))
