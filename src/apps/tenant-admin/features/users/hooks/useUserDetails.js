import { useCallback, useEffect, useState } from 'react'
import { getUserAvatarColor } from '../constants/userTypes.js'
import { getApiErrorMessage } from '../mappers/userMapper.js'
import {
  getUser,
  resetUserPassword,
  updateUser,
} from '../services/userService.js'

export function useUserDetails(userId) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const fetchUser = useCallback(async () => {
    if (!userId) return

    setIsLoading(true)
    setError('')

    try {
      const data = await getUser(userId)
      setUser({
        ...data,
        avatarColor: getUserAvatarColor(Number(String(userId).length)),
      })
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل تفاصيل المستخدم.'))
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }, [userId])

  useEffect(() => {
    fetchUser()
  }, [fetchUser])

  const clearMessages = useCallback(() => {
    setError('')
    setSuccessMessage('')
  }, [])

  const handleUpdateUser = useCallback(
    async (_currentUser, form) => {
      setIsSubmitting(true)
      clearMessages()

      try {
        const updated = await updateUser(userId, form)
        setUser({
          ...updated,
          avatarColor: getUserAvatarColor(Number(String(userId).length)),
        })
        setSuccessMessage('تم تحديث بيانات المستخدم بنجاح.')
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر تحديث المستخدم.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [clearMessages, userId],
  )

  const handleResetPassword = useCallback(
    async (_currentUser, form) => {
      setIsSubmitting(true)
      clearMessages()

      try {
        await resetUserPassword(userId, form)
        setSuccessMessage('تم تعيين كلمة المرور الجديدة بنجاح.')
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إعادة تعيين كلمة المرور.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [clearMessages, userId],
  )

  return {
    user,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    refetch: fetchUser,
    updateUser: handleUpdateUser,
    resetPassword: handleResetPassword,
  }
}
