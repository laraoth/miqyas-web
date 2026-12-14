import { useCallback, useEffect, useState } from 'react'
import { getApiErrorMessage } from '../mappers/eligibilityMapper.js'
import { listExams } from '../services/examService.js'
import {
  createEligibilityChain,
  deleteEligibilityChain,
  listEligibilityChains,
  updateEligibilityChain,
} from '../services/eligibilityService.js'

export function useExamEligibility(examId) {
  const [chains, setChains] = useState([])
  const [exams, setExams] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const fetchChains = useCallback(async () => {
    if (!examId) return

    setIsLoading(true)
    setError('')

    try {
      const examsData = await listExams()
      setExams(examsData)

      const data = await listEligibilityChains(examId, examsData)
      setChains(data)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل شروط الأهلية.'))
      setChains([])
    } finally {
      setIsLoading(false)
    }
  }, [examId])

  useEffect(() => {
    fetchChains()
  }, [fetchChains])

  useEffect(() => {
    if (!successMessage) return undefined
    const timer = setTimeout(() => setSuccessMessage(''), 4000)
    return () => clearTimeout(timer)
  }, [successMessage])

  const createChain = useCallback(
    async (form) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await createEligibilityChain(examId, form)
        await fetchChains()
        setSuccessMessage('تم إضافة شرط الأهلية بنجاح.')
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إضافة شرط الأهلية.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [examId, fetchChains],
  )

  const updateChain = useCallback(
    async (chainId, form) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await updateEligibilityChain(chainId, form)
        await fetchChains()
        setSuccessMessage('تم تحديث شرط الأهلية بنجاح.')
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر تحديث شرط الأهلية.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchChains],
  )

  const removeChain = useCallback(
    async (chain) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await deleteEligibilityChain(chain.id)
        await fetchChains()
        setSuccessMessage('تم حذف شرط الأهلية بنجاح.')
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر حذف شرط الأهلية.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchChains],
  )

  const prerequisiteExams = exams.filter((exam) => exam.id !== examId)

  return {
    chains,
    prerequisiteExams,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    createChain,
    updateChain,
    removeChain,
    refetch: fetchChains,
  }
}
