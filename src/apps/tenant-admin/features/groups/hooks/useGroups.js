import { useCallback, useEffect, useState } from 'react'
import { getApiErrorMessage } from '../mappers/cohortMapper.js'
import {
  createCohort,
  deleteCohort,
  getCohort,
  listCohorts,
  updateCohort,
} from '../services/cohortService.js'

export function useGroups() {
  const [groups, setGroups] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const fetchGroups = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const data = await listCohorts()
      setGroups(data)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل المجموعات.'))
      setGroups([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchGroups()
  }, [fetchGroups])

  const fetchGroupDetails = useCallback(async (cohortId) => {
    try {
      return await getCohort(cohortId)
    } catch (requestError) {
      throw new Error(getApiErrorMessage(requestError, 'تعذر تحميل تفاصيل المجموعة.'))
    }
  }, [])

  const createGroup = useCallback(
    async (form) => {
      setIsSubmitting(true)
      setError('')

      try {
        const created = await createCohort(form)
        await fetchGroups()
        return created
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إنشاء المجموعة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchGroups],
  )

  const updateGroup = useCallback(
    async (cohortId, form) => {
      setIsSubmitting(true)
      setError('')

      try {
        const updated = await updateCohort(cohortId, form)
        await fetchGroups()
        return updated
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر تحديث المجموعة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchGroups],
  )

  const removeGroup = useCallback(
    async (cohortId) => {
      setIsSubmitting(true)
      setError('')

      try {
        await deleteCohort(cohortId)
        await fetchGroups()
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر حذف المجموعة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchGroups],
  )

  const updateGroupMemberCount = useCallback((cohortId, memberCount) => {
    setGroups((current) =>
      current.map((group) =>
        group.id === cohortId ? { ...group, memberCount } : group,
      ),
    )
  }, [])

  return {
    groups,
    isLoading,
    error,
    isSubmitting,
    refetch: fetchGroups,
    fetchGroupDetails,
    createGroup,
    updateGroup,
    removeGroup,
    updateGroupMemberCount,
  }
}
