import { useCallback, useEffect, useMemo, useState } from 'react'
import { buildExamStats, getApiErrorMessage } from '../mappers/examMapper.js'
import {
  archiveExam,
  createExam,
  deleteExam,
  listExams,
  publishExam,
  updateExam,
} from '../services/examService.js'

function filterExams(exams, { searchQuery, statusFilter }) {
  const query = searchQuery.trim().toLowerCase()

  return exams.filter((exam) => {
    if (statusFilter !== 'all' && exam.status !== statusFilter) {
      return false
    }

    if (!query) return true

    return (
      exam.name.toLowerCase().includes(query) ||
      exam.code.toLowerCase().includes(query) ||
      exam.description.toLowerCase().includes(query)
    )
  })
}

export function useExams() {
  const [exams, setExams] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const fetchExams = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const data = await listExams()
      setExams(data)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل الامتحانات.'))
      setExams([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchExams()
  }, [fetchExams])

  useEffect(() => {
    if (!successMessage) return undefined
    const timer = setTimeout(() => setSuccessMessage(''), 4000)
    return () => clearTimeout(timer)
  }, [successMessage])

  const filteredExams = useMemo(
    () => filterExams(exams, { searchQuery, statusFilter }),
    [exams, searchQuery, statusFilter],
  )

  const stats = useMemo(() => buildExamStats(exams), [exams])

  const runMutation = useCallback(
    async (action, successText, fallbackError) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        const result = await action()
        await fetchExams()
        setSuccessMessage(successText)
        return result
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, fallbackError)
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchExams],
  )

  const createExamRecord = useCallback(
    (form) =>
      runMutation(() => createExam(form), 'تم إنشاء الامتحان بنجاح.', 'تعذر إنشاء الامتحان.'),
    [runMutation],
  )

  const updateExamRecord = useCallback(
    (examId, form) =>
      runMutation(
        () => updateExam(examId, form),
        'تم تحديث الامتحان بنجاح.',
        'تعذر تحديث الامتحان.',
      ),
    [runMutation],
  )

  const removeExam = useCallback(
    (examId) =>
      runMutation(() => deleteExam(examId), 'تم حذف الامتحان بنجاح.', 'تعذر حذف الامتحان.'),
    [runMutation],
  )

  const publishExamRecord = useCallback(
    (examId) =>
      runMutation(() => publishExam(examId), 'تم نشر الامتحان بنجاح.', 'تعذر نشر الامتحان.'),
    [runMutation],
  )

  const archiveExamRecord = useCallback(
    (examId) =>
      runMutation(() => archiveExam(examId), 'تم أرشفة الامتحان بنجاح.', 'تعذر أرشفة الامتحان.'),
    [runMutation],
  )

  return {
    exams: filteredExams,
    allExams: exams,
    stats,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    createExam: createExamRecord,
    updateExam: updateExamRecord,
    removeExam,
    publishExam: publishExamRecord,
    archiveExam: archiveExamRecord,
    refetch: fetchExams,
  }
}
