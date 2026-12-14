import { useCallback, useEffect, useState } from 'react'
import { DEFAULT_SECURITY_SETTINGS } from '../constants/securityPoliciesData.js'
import {
  getApiErrorMessage,
  policiesEqual,
} from '../mappers/securityPolicyMapper.js'
import {
  getSecurityPolicies,
  updateSecurityPolicies,
} from '../services/securityPolicyService.js'

export function useSecurityPolicies() {
  const [savedSettings, setSavedSettings] = useState(null)
  const [settings, setSettings] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const loadPolicies = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const data = await getSecurityPolicies()
      setSavedSettings(data)
      setSettings(data)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل سياسات الأمان.'))
      setSavedSettings(DEFAULT_SECURITY_SETTINGS)
      setSettings(DEFAULT_SECURITY_SETTINGS)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadPolicies()
  }, [loadPolicies])

  const savePolicies = useCallback(async () => {
    if (!settings) return null

    setIsSubmitting(true)
    setError('')

    try {
      const updated = await updateSecurityPolicies(settings)
      setSavedSettings(updated)
      setSettings(updated)
      return updated
    } catch (requestError) {
      const message = getApiErrorMessage(requestError, 'تعذر حفظ سياسات الأمان.')
      setError(message)
      throw new Error(message)
    } finally {
      setIsSubmitting(false)
    }
  }, [settings])

  const cancelChanges = useCallback(() => {
    if (savedSettings) {
      setSettings(savedSettings)
    }
  }, [savedSettings])

  const hasChanges = Boolean(settings && savedSettings && !policiesEqual(settings, savedSettings))

  return {
    settings,
    setSettings,
    isLoading,
    isSubmitting,
    error,
    hasChanges,
    savePolicies,
    cancelChanges,
    refetch: loadPolicies,
  }
}
