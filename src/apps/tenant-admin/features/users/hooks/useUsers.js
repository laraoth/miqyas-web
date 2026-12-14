import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  buildInviteSuccessMessage,
  buildUsersStats,
  extractInviteTokenFromApi,
  extractInviteTokenFromError,
  getApiErrorMessage,
} from '../mappers/userMapper.js'
import {
  createUser,
  deactivateUser,
  inviteUser,
  listUsers,
  resetUserPassword,
  updateUser,
} from '../services/userService.js'

function filterUsers(users, searchQuery, userTypeFilter, statusFilter) {
  const query = searchQuery.trim().toLowerCase()

  return users.filter((user) => {
    const matchesSearch =
      !query ||
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query)

    const matchesStatus = statusFilter === 'all' || user.status === statusFilter
    const matchesType = userTypeFilter === 'all' || user.userType === userTypeFilter

    return matchesSearch && matchesStatus && matchesType
  })
}

export function useUsers() {
  const [users, setUsers] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [userTypeFilter, setUserTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const fetchUsers = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const data = await listUsers()
      setUsers(data)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل المستخدمين.'))
      setUsers([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  const filteredUsers = useMemo(
    () => filterUsers(users, searchQuery, userTypeFilter, statusFilter),
    [users, searchQuery, userTypeFilter, statusFilter],
  )

  const stats = useMemo(() => buildUsersStats(users), [users])

  const clearMessages = useCallback(() => {
    setError('')
    setSuccessMessage('')
  }, [])

  const handleCreateUser = useCallback(
    async (form) => {
      setIsSubmitting(true)
      clearMessages()

      try {
        await createUser(form)
        await fetchUsers()
        setSuccessMessage('تم إنشاء المستخدم بنجاح.')
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إنشاء المستخدم.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [clearMessages, fetchUsers],
  )

  const handleInviteUser = useCallback(
    async (form) => {
      setIsSubmitting(true)
      clearMessages()

      try {
        const payload = await inviteUser(form)
        const token = extractInviteTokenFromApi(payload)
        await fetchUsers()
        setSuccessMessage(buildInviteSuccessMessage(form.email, token))
      } catch (requestError) {
        const dumpedToken = extractInviteTokenFromError(requestError)
        if (dumpedToken) {
          await fetchUsers()
          setSuccessMessage(buildInviteSuccessMessage(form.email, dumpedToken, true))
          return
        }

        const message = getApiErrorMessage(requestError, 'تعذر إرسال الدعوة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [clearMessages, fetchUsers],
  )

  const handleUpdateUser = useCallback(
    async (user, form) => {
      setIsSubmitting(true)
      clearMessages()

      try {
        await updateUser(user.id, form)
        await fetchUsers()
        setSuccessMessage(`تم تحديث بيانات ${user.name}.`)
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر تحديث المستخدم.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [clearMessages, fetchUsers],
  )

  const handleDeactivateUser = useCallback(
    async (user) => {
      setIsSubmitting(true)
      clearMessages()

      try {
        await deactivateUser(user.id)
        await fetchUsers()
        setSuccessMessage(`تم تعطيل ${user.name}.`)
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر تعطيل المستخدم.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [clearMessages, fetchUsers],
  )

  const handleResetPassword = useCallback(
    async (user, form) => {
      setIsSubmitting(true)
      clearMessages()

      try {
        await resetUserPassword(user.id, form)
        setSuccessMessage(`تم تعيين كلمة مرور جديدة لـ ${user.name}.`)
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إعادة تعيين كلمة المرور.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [clearMessages],
  )

  return {
    users: filteredUsers,
    stats,
    totalUsers: users.length,
    searchQuery,
    setSearchQuery,
    userTypeFilter,
    setUserTypeFilter,
    statusFilter,
    setStatusFilter,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    clearMessages,
    fetchUsers,
    createUser: handleCreateUser,
    inviteUser: handleInviteUser,
    updateUser: handleUpdateUser,
    deactivateUser: handleDeactivateUser,
    resetPassword: handleResetPassword,
  }
}
