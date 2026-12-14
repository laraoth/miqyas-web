import { useCallback, useEffect, useState } from 'react'
import { getApiErrorMessage } from '../mappers/tenantMapper.js'
import {
  createTenant,
  listTenants,
  reactivateTenant,
  suspendTenant,
  updateTenant,
} from '../services/tenantService.js'

export function useOrganizations() {
  const [organizations, setOrganizations] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const fetchOrganizations = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const data = await listTenants()
      setOrganizations(data)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل قائمة المنظمات.'))
      setOrganizations([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchOrganizations()
  }, [fetchOrganizations])

  const createOrganization = useCallback(
    async (form) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        const created = await createTenant(form)
        await fetchOrganizations()
        return created
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إنشاء المنظمة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchOrganizations],
  )

  const updateOrganization = useCallback(
    async (tenantId, form) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        const updated = await updateTenant(tenantId, form)
        await fetchOrganizations()
        return updated
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر تحديث المنظمة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchOrganizations],
  )

  const suspendOrganization = useCallback(
    async (tenantId) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        const updated = await suspendTenant(tenantId)
        await fetchOrganizations()
        setSuccessMessage('تم تعليق المنظمة بنجاح.')
        return updated
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر تعليق المنظمة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchOrganizations],
  )

  const reactivateOrganization = useCallback(
    async (tenantId) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        const updated = await reactivateTenant(tenantId)
        await fetchOrganizations()
        setSuccessMessage('تم إعادة تفعيل المنظمة بنجاح.')
        return updated
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إعادة تفعيل المنظمة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchOrganizations],
  )

  return {
    organizations,
    isLoading,
    error,
    successMessage,
    isSubmitting,
    refetch: fetchOrganizations,
    createOrganization,
    updateOrganization,
    suspendOrganization,
    reactivateOrganization,
  }
}
