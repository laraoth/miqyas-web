import { useCallback, useEffect, useState } from 'react'
import { listCohorts } from '../../groups/services/cohortService.js'
import { listUsers } from '../../users/services/userService.js'
import { getApiErrorMessage } from '../mappers/enrollmentMapper.js'
import {
  createExamEnrollment,
  deleteExamEnrollment,
  listExamEnrollments,
} from '../services/enrollmentService.js'

export function useExamEnrollments(examId) {
  const [enrollments, setEnrollments] = useState([])
  const [users, setUsers] = useState([])
  const [cohorts, setCohorts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const fetchEnrollments = useCallback(async () => {
    if (!examId) return

    setIsLoading(true)
    setError('')

    try {
      const [usersData, cohortsData] = await Promise.all([listUsers(), listCohorts()])
      setUsers(usersData)
      setCohorts(cohortsData)

      const data = await listExamEnrollments(examId, usersData)
      setEnrollments(data)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل المسجلين.'))
      setEnrollments([])
    } finally {
      setIsLoading(false)
    }
  }, [examId])

  useEffect(() => {
    fetchEnrollments()
  }, [fetchEnrollments])

  useEffect(() => {
    if (!successMessage) return undefined
    const timer = setTimeout(() => setSuccessMessage(''), 4000)
    return () => clearTimeout(timer)
  }, [successMessage])

  const createEnrollment = useCallback(
    async (form) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await createExamEnrollment(examId, form)
        await fetchEnrollments()
        setSuccessMessage('تم إضافة المسجل بنجاح.')
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إضافة المسجل.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [examId, fetchEnrollments],
  )

  const removeEnrollment = useCallback(
    async (enrollment) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await deleteExamEnrollment(examId, enrollment.id)
        await fetchEnrollments()
        setSuccessMessage('تم حذف التسجيل بنجاح.')
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر حذف التسجيل.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [examId, fetchEnrollments],
  )

  const examineeUsers = users.filter((user) => user.userType === 'examinee')

  return {
    enrollments,
    users: examineeUsers,
    cohorts,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    createEnrollment,
    removeEnrollment,
    refetch: fetchEnrollments,
  }
}
