import { useCallback, useEffect, useState } from 'react'
import { getApiErrorMessage } from '../mappers/candidateExamMapper.js'
import { getCandidateExam, listCandidateExams } from '../services/candidateExamService.js'

export function useCandidateExams() {
  const [exams, setExams] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const refetch = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const data = await listCandidateExams()
      setExams(data)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل التقييمات المتاحة.'))
      setExams([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    refetch()
  }, [refetch])

  return {
    exams,
    isLoading,
    error,
    refetch,
  }
}

export function useCandidateExam(examId) {
  const [exam, setExam] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const refetch = useCallback(async () => {
    if (!examId) {
      setExam(null)
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const data = await getCandidateExam(examId)
      setExam(data)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل تفاصيل التقييم.'))
      setExam(null)
    } finally {
      setIsLoading(false)
    }
  }, [examId])

  useEffect(() => {
    refetch()
  }, [refetch])

  return {
    exam,
    isLoading,
    error,
    refetch,
  }
}
