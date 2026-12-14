import { useCallback, useEffect, useState } from 'react'
import { getApiErrorMessage } from '../mappers/roleMapper.js'
import {
  createRole,
  deleteRole,
  listRoles,
  updateRole,
} from '../services/roleService.js'

export function useRoles() {
  const [roles, setRoles] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const fetchRoles = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const data = await listRoles()
      setRoles(data)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل الأدوار.'))
      setRoles([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchRoles()
  }, [fetchRoles])

  const create = useCallback(
    async (form) => {
      setIsSubmitting(true)
      setError('')

      try {
        const created = await createRole(form)
        await fetchRoles()
        return created
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إنشاء الدور.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchRoles],
  )

  const update = useCallback(
    async (roleId, form) => {
      setIsSubmitting(true)
      setError('')

      try {
        const updated = await updateRole(roleId, form)
        await fetchRoles()
        return updated
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر تحديث الدور.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchRoles],
  )

  const remove = useCallback(
    async (roleId) => {
      setIsSubmitting(true)
      setError('')

      try {
        await deleteRole(roleId)
        await fetchRoles()
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر حذف الدور.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchRoles],
  )

  return {
    roles,
    isLoading,
    error,
    isSubmitting,
    refetch: fetchRoles,
    createRole: create,
    updateRole: update,
    removeRole: remove,
  }
}
