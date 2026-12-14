import { useCallback, useEffect, useState } from 'react'
import { t } from '@/common/i18n/t.js'
import { useAuthStore } from '@/store/useAuthStore.js'
import { getApiErrorMessage, mapCentralUserToProfile } from '../mappers/identityMapper.js'
import {
  getPermissions,
  getProfile,
  listIdentitySessions,
  revokeAllIdentitySessions,
  revokeIdentitySession,
  updateProfile,
} from '../services/identityService.js'

export function useAccount(activeTab) {
  const user = useAuthStore((state) => state.user)
  const setUser = useAuthStore((state) => state.setUser)
  const setPermissions = useAuthStore((state) => state.setPermissions)
  const isCentral = user?.scope === 'central' || user?.role === 'super_admin'

  const [profile, setProfile] = useState(null)
  const [permissions, setPermissionsState] = useState({ permissions: [], roles: [] })
  const [sessions, setSessions] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const syncUser = useCallback(
    (patch) => {
      const current = useAuthStore.getState().user
      setUser({ ...current, ...patch })
    },
    [setUser],
  )

  const loadProfile = useCallback(async () => {
    const data = await getProfile()
    setProfile(data)
    syncUser({
      ...data,
      name: data.name,
      role: data.role,
      userTypeLabel: data.userTypeLabel,
    })
    return data
  }, [syncUser])

  const loadPermissions = useCallback(async () => {
    const data = await getPermissions()
    setPermissionsState(data)
    setPermissions(data.permissions)
    syncUser({ roles: data.roles })
    return data
  }, [setPermissions, syncUser])

  const loadSessions = useCallback(async () => {
    const data = await listIdentitySessions()
    setSessions(data)
    return data
  }, [])

  const loadTabData = useCallback(async () => {
    if (isCentral) {
      setError('')
      setProfile(mapCentralUserToProfile(user))
      setIsLoading(false)
      return
    }

    if (activeTab === 'appearance') {
      setIsLoading(false)
      setError('')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      if (activeTab === 'profile') {
        await loadProfile()
      } else if (activeTab === 'permissions') {
        await loadPermissions()
      } else if (activeTab === 'sessions') {
        await loadSessions()
      }
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, t('account.loadError')))
    } finally {
      setIsLoading(false)
    }
  }, [activeTab, isCentral, loadPermissions, loadProfile, loadSessions, user])

  useEffect(() => {
    loadTabData()
  }, [loadTabData])

  const saveProfile = useCallback(
    async (form) => {
      if (useAuthStore.getState().user?.scope === 'central') {
        return useAuthStore.getState().user
      }

      setIsSubmitting(true)
      setError('')

      try {
        const updated = await updateProfile(form)
        setProfile(updated)
        syncUser({ ...updated, name: updated.name })
        return updated
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, t('account.saveError'))
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [syncUser],
  )

  const removeSession = useCallback(
    async (sessionId) => {
      setIsSubmitting(true)
      setError('')

      try {
        await revokeIdentitySession(sessionId)
        await loadSessions()
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, t('account.revokeError'))
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [loadSessions],
  )

  const removeAllSessions = useCallback(async () => {
    setIsSubmitting(true)
    setError('')

    try {
      await revokeAllIdentitySessions()
      await loadSessions()
    } catch (requestError) {
      const message = getApiErrorMessage(requestError, t('account.revokeAllError'))
      setError(message)
      throw new Error(message)
    } finally {
      setIsSubmitting(false)
    }
  }, [loadSessions])

  return {
    profile,
    permissions,
    sessions,
    isLoading,
    isSubmitting,
    error,
    isCentral,
    saveProfile,
    removeSession,
    removeAllSessions,
    refetch: loadTabData,
  }
}
