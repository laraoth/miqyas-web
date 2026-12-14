import { useCallback, useEffect, useState } from 'react'
import { listExams } from '../../exams/services/examService.js'
import { getApiErrorMessage } from '../mappers/certificateMapper.js'
import { listCertificates } from '../services/certificateService.js'

export function useCandidateCertificates() {
  const [certificates, setCertificates] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const refetch = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const [certs, exams] = await Promise.all([
        listCertificates(),
        listExams().catch(() => []),
      ])
      const examNames = Object.fromEntries(exams.map((exam) => [exam.id, exam.name]))
      setCertificates(
        certs.items.map((item) => ({
          ...item,
          examName: examNames[item.examId] || item.examName,
        })),
      )
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل الشهادات.'))
      setCertificates([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    refetch()
  }, [refetch])

  return { certificates, isLoading, error, refetch }
}
