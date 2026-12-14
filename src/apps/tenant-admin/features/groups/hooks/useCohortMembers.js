import { useCallback, useEffect, useState } from 'react'
import { listUsers } from '../../users/services/userService.js'
import {
  enrichMembersWithUsers,
  getApiErrorMessage,
} from '../mappers/cohortMemberMapper.js'
import {
  addCohortMember,
  listCohortMembers,
  removeCohortMember,
} from '../services/cohortMemberService.js'

export function useCohortMembers(cohortId, isOpen) {
  const [members, setMembers] = useState([])
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const loadData = useCallback(async () => {
    if (!cohortId) return 0

    setIsLoading(true)
    setError('')

    try {
      const [memberItems, userItems] = await Promise.all([
        listCohortMembers(cohortId),
        listUsers(),
      ])

      const enrichedMembers = enrichMembersWithUsers(memberItems, userItems)
      setUsers(userItems)
      setMembers(enrichedMembers)
      return enrichedMembers.length
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل أعضاء المجموعة.'))
      setMembers([])
      return 0
    } finally {
      setIsLoading(false)
    }
  }, [cohortId])

  useEffect(() => {
    if (isOpen && cohortId) {
      loadData()
    }
  }, [isOpen, cohortId, loadData])

  const addMember = useCallback(
    async (userId, membershipRole = 'member') => {
      if (!cohortId) return

      setIsSubmitting(true)
      setError('')

      try {
        await addCohortMember(cohortId, userId, membershipRole)
        return await loadData()
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إضافة العضو.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [cohortId, loadData],
  )

  const removeMember = useCallback(
    async (userId) => {
      if (!cohortId) return

      setIsSubmitting(true)
      setError('')

      try {
        await removeCohortMember(cohortId, userId)
        return await loadData()
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إزالة العضو.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [cohortId, loadData],
  )

  const availableUsers = users.filter(
    (user) => user.isActive && !members.some((member) => member.userId === user.id),
  )

  return {
    members,
    availableUsers,
    isLoading,
    isSubmitting,
    error,
    addMember,
    removeMember,
    refetch: loadData,
  }
}

export function useCohortMembersList(cohortId, enabled = true) {
  const [members, setMembers] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!enabled || !cohortId) {
      setMembers([])
      return
    }

    let cancelled = false

    async function fetchMembers() {
      setIsLoading(true)
      setError('')

      try {
        const [memberItems, userItems] = await Promise.all([
          listCohortMembers(cohortId),
          listUsers(),
        ])

        if (!cancelled) {
          setMembers(enrichMembersWithUsers(memberItems, userItems))
        }
      } catch (requestError) {
        if (!cancelled) {
          setError(getApiErrorMessage(requestError, 'تعذر تحميل الأعضاء.'))
          setMembers([])
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    fetchMembers()

    return () => {
      cancelled = true
    }
  }, [cohortId, enabled])

  return { members, isLoading, error, memberCount: members.length }
}
