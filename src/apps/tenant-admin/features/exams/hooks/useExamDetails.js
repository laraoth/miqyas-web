import { useCallback, useEffect, useState } from 'react'
import { getApiErrorMessage } from '../mappers/examMapper.js'
import { exportExamResults } from '../services/examStructureService.js'
import {
  archiveExam,
  deleteExam,
  getExam,
  publishExam,
  updateExam,
} from '../services/examService.js'

export function useExamDetails(examId) {
  const [exam, setExam] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const fetchExam = useCallback(async () => {
    if (!examId) return

    setIsLoading(true)
    setError('')

    try {
      const data = await getExam(examId)
      setExam(data)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل تفاصيل الامتحان.'))
      setExam(null)
    } finally {
      setIsLoading(false)
    }
  }, [examId])

  useEffect(() => {
    fetchExam()
  }, [fetchExam])

  useEffect(() => {
    if (!successMessage) return undefined
    const timer = setTimeout(() => setSuccessMessage(''), 4000)
    return () => clearTimeout(timer)
  }, [successMessage])

  const runMutation = useCallback(
    async (action, successText, fallbackError) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        const result = await action()
        setExam(result)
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
    [],
  )

  const updateExamRecord = useCallback(
    (form) =>
      runMutation(
        () => updateExam(examId, form),
        'تم تحديث الامتحان بنجاح.',
        'تعذر تحديث الامتحان.',
      ),
    [examId, runMutation],
  )

  const removeExam = useCallback(
    () => runMutation(() => deleteExam(examId).then(() => null), 'تم حذف الامتحان.', 'تعذر حذف الامتحان.'),
    [examId, runMutation],
  )

  const publishExamRecord = useCallback(
    () =>
      runMutation(() => publishExam(examId), 'تم نشر الامتحان بنجاح.', 'تعذر نشر الامتحان.'),
    [examId, runMutation],
  )

  const archiveExamRecord = useCallback(
    () =>
      runMutation(() => archiveExam(examId), 'تم أرشفة الامتحان بنجاح.', 'تعذر أرشفة الامتحان.'),
    [examId, runMutation],
  )

  const exportResults = useCallback(
    async (examCode) => {
      setIsExporting(true)
      setError('')
      setSuccessMessage('')

      try {
        await exportExamResults(examId, examCode)
        setSuccessMessage('تم تنزيل ملف النتائج.')
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر تصدير النتائج.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsExporting(false)
      }
    },
    [examId],
  )

  return {
    exam,
    isLoading,
    isSubmitting,
    isExporting,
    error,
    successMessage,
    updateExam: updateExamRecord,
    removeExam,
    publishExam: publishExamRecord,
    archiveExam: archiveExamRecord,
    exportResults,
    refetch: fetchExam,
  }
}
