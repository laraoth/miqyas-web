import { useCallback, useEffect, useMemo, useState } from 'react'
import { listUsers } from '../../users/services/userService.js'
import { getApiErrorMessage } from '../mappers/roleMapper.js'
import {
  assignRoleToUser,
  unassignRoleFromUser,
} from '../services/roleService.js'

function userHasRole(user, role) {
  if (!user || !role) return false

  const roleName = String(role.name ?? '').trim().toLowerCase()
  const roleId = String(role.id ?? '')

  const roleEntries = Array.isArray(user.role) ? user.role : []

  return roleEntries.some((entry) => {
    if (entry == null) return false
    if (typeof entry === 'string') {
      return entry.trim().toLowerCase() === roleName
    }
    if (typeof entry === 'object') {
      const entryId = entry.role_id ?? entry.id
      const entryName = entry.role_name ?? entry.name
      return (
        (entryId && String(entryId) === roleId) ||
        (entryName && String(entryName).trim().toLowerCase() === roleName)
      )
    }
    return false
  })
}

export function useRoleUsers(role, isOpen) {
  const [users, setUsers] = useState([])
  const [assignedUserIds, setAssignedUserIds] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const loadData = useCallback(async () => {
    if (!role?.id) return

    setIsLoading(true)
    setError('')

    try {
      const userItems = await listUsers()
      setUsers(userItems)

      const matchedIds = userItems
        .filter((user) => userHasRole(user, role))
        .map((user) => user.id)
        .filter(Boolean)

      setAssignedUserIds(matchedIds)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل مستخدمي الدور.'))
      setUsers([])
      setAssignedUserIds([])
    } finally {
      setIsLoading(false)
    }
  }, [role])

  useEffect(() => {
    if (isOpen && role?.id) {
      loadData()
    }
  }, [isOpen, role?.id, loadData])

  const assignedUsers = useMemo(
    () =>
      assignedUserIds
        .map((id) => users.find((user) => user.id === id))
        .filter(Boolean),
    [assignedUserIds, users],
  )

  const availableUsers = useMemo(
    () =>
      users.filter(
        (user) => user.isActive && user.id && !assignedUserIds.includes(user.id),
      ),
    [users, assignedUserIds],
  )

  const assignUser = useCallback(
    async (userId) => {
      if (!role?.id || !userId) return

      setIsSubmitting(true)
      setError('')

      try {
        await assignRoleToUser(role.id, userId)
        setAssignedUserIds((current) =>
          current.includes(userId) ? current : [...current, userId],
        )
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر تعيين المستخدم للدور.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [role?.id],
  )

  const unassignUser = useCallback(
    async (userId) => {
      if (!role?.id || !userId) return

      setIsSubmitting(true)
      setError('')

      try {
        await unassignRoleFromUser(role.id, userId)
        setAssignedUserIds((current) => current.filter((id) => id !== userId))
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إزالة المستخدم من الدور.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [role?.id],
  )

  return {
    assignedUsers,
    availableUsers,
    isLoading,
    isSubmitting,
    error,
    assignUser,
    unassignUser,
  }
}
