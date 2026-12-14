import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { clearAllRequestState } from '@/common/services/requestCache.js'

const initialState = {
  user: null,
  token: null,
  permissions: [],
  isAuthenticated: false,
}

export const useAuthStore = create(
  persist(
    (set) => ({
      ...initialState,

      setAuth: ({ user, token, permissions = [] }) =>
        set({
          user,
          token,
          permissions,
          isAuthenticated: Boolean(token),
        }),

      setUser: (user) => set({ user }),

      setToken: (token) =>
        set({
          token,
          isAuthenticated: Boolean(token),
        }),

      setPermissions: (permissions) => set({ permissions }),

      clearAuth: () => {
        clearAllRequestState()
        set({ ...initialState })
      },
    }),
    {
      name: 'eae-auth',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        permissions: state.permissions,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
)
