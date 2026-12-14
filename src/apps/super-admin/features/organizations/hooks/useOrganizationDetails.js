import { useCallback, useEffect, useState } from 'react'
import { getApiErrorMessage } from '../mappers/tenantMapper.js'
import {
  getTenant,
  reactivateTenant,
  suspendTenant,
  updateTenant,
} from '../services/tenantService.js'

export function useOrganizationDetails(organizationId) {
  const [organization, setOrganization] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [notFound, setNotFound] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const fetchOrganization = useCallback(async () => {
    if (!organizationId) {
      setOrganization(null)
      setNotFound(true)
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    setError('')
    setNotFound(false)

    try {
      const data = await getTenant(organizationId)
      setOrganization(data)
    } catch (requestError) {
      if (requestError?.response?.status === 404) {
        setNotFound(true)
        setOrganization(null)
      } else {
        setError(getApiErrorMessage(requestError, 'تعذر تحميل بيانات المنظمة.'))
      }
    } finally {
      setIsLoading(false)
    }
  }, [organizationId])

  useEffect(() => {
    fetchOrganization()
  }, [fetchOrganization])

  const updateOrganization = useCallback(
    async (form) => {
      if (!organizationId) return null

      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        const updated = await updateTenant(organizationId, form)
        setOrganization(updated)
        return updated
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر تحديث المنظمة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [organizationId],
  )

  const suspendOrganization = useCallback(async () => {
    if (!organizationId) return null

    setIsSubmitting(true)
    setError('')
    setSuccessMessage('')

    try {
      const updated = await suspendTenant(organizationId)
      setOrganization(updated)
      setSuccessMessage('تم تعليق المنظمة بنجاح.')
      return updated
    } catch (requestError) {
      const message = getApiErrorMessage(requestError, 'تعذر تعليق المنظمة.')
      setError(message)
      throw new Error(message)
    } finally {
      setIsSubmitting(false)
    }
  }, [organizationId])

  const reactivateOrganization = useCallback(async () => {
    if (!organizationId) return null

    setIsSubmitting(true)
    setError('')
    setSuccessMessage('')

    try {
      const updated = await reactivateTenant(organizationId)
      setOrganization(updated)
      setSuccessMessage('تم إعادة تفعيل المنظمة بنجاح.')
      return updated
    } catch (requestError) {
      const message = getApiErrorMessage(requestError, 'تعذر إعادة تفعيل المنظمة.')
      setError(message)
      throw new Error(message)
    } finally {
      setIsSubmitting(false)
    }
  }, [organizationId])

  return {
    organization,
    isLoading,
    error,
    successMessage,
    notFound,
    isSubmitting,
    refetch: fetchOrganization,
    updateOrganization,
    suspendOrganization,
    reactivateOrganization,
  }
}
