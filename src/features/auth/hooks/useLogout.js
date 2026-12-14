import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { logoutTenant } from '@/features/identity/services/identityService.js'
import { useAuthStore } from '@/store/useAuthStore.js'

export function useLogout() {
  const navigate = useNavigate()
  const clearAuth = useAuthStore((state) => state.clearAuth)

  return useCallback(async () => {
    const scope = useAuthStore.getState().user?.scope

    try {
      if (scope === 'tenant') {
        const sessionId = useAuthStore.getState().user?.sessionId
        await logoutTenant(sessionId)
      }
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('[Auth] Logout API failed', error)
      }
    } finally {
      clearAuth()
      navigate('/login', { replace: true })
    }
  }, [clearAuth, navigate])
}
