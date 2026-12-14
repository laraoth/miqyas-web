import { useCallback, useEffect, useMemo, useState } from 'react'
import { listExams } from '../../exams/services/examService.js'
import { listUsers } from '../../users/services/userService.js'
import { getApiErrorMessage } from '../mappers/certificateMapper.js'
import {
  downloadSessionCertificate,
  getSessionCertificate,
  listCertificates,
  regenerateCertificate as regenerateCertificateRequest,
  revokeCertificate as revokeCertificateRequest,
  verifyCertificate as verifyCertificateRequest,
} from '../services/certificateService.js'

function enrichCertificate(certificate, exams, users) {
  if (!certificate) return null
  const exam = exams.find((item) => item.id === certificate.examId)
  const user = users.find((item) => item.id === certificate.candidateId)
  return {
    ...certificate,
    examName: exam?.name || certificate.examName,
    candidateName: user?.name || certificate.candidateName,
  }
}

export function useCertificates() {
  const [certificates, setCertificates] = useState([])
  const [exams, setExams] = useState([])
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [verifyResult, setVerifyResult] = useState(null)

  const fetchCertificates = useCallback(async () => {
    setIsLoading(true)
    setError('')
    setSuccessMessage('')

    try {
      const data = await listCertificates()
      setCertificates(data.items)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل الشهادات.'))
      setCertificates([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  const loadLookups = useCallback(async () => {
    const [examsResult, usersResult] = await Promise.allSettled([listExams(), listUsers()])
    setExams(examsResult.status === 'fulfilled' ? examsResult.value : [])
    setUsers(usersResult.status === 'fulfilled' ? usersResult.value : [])
  }, [])

  useEffect(() => {
    fetchCertificates()
    loadLookups()
  }, [fetchCertificates, loadLookups])

  const enrichedCertificates = useMemo(
    () => certificates.map((item) => enrichCertificate(item, exams, users)),
    [certificates, exams, users],
  )

  const filteredCertificates = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return enrichedCertificates.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false
      if (!query) return true
      return (
        item.code.toLowerCase().includes(query) ||
        item.candidateName.toLowerCase().includes(query) ||
        item.examName.toLowerCase().includes(query)
      )
    })
  }, [enrichedCertificates, searchQuery, statusFilter])

  const upsertCertificate = useCallback((certificate) => {
    if (!certificate?.id) return
    setCertificates((current) => {
      const without = current.filter((item) => item.id !== certificate.id && item.code !== certificate.code)
      return [certificate, ...without]
    })
  }, [])

  const verifyCertificate = useCallback(async (code) => {
    const value = String(code || '').trim()
    if (!value) return null

    setIsSubmitting(true)
    setError('')
    setSuccessMessage('')
    setVerifyResult(null)

    try {
      const result = await verifyCertificateRequest(value)
      setVerifyResult(result)
      setSuccessMessage(
        result.valid ? `الشهادة ${result.code} صالحة.` : 'الشهادة غير صالحة أو ملغاة.',
      )
      return result
    } catch (requestError) {
      const message = getApiErrorMessage(requestError, 'تعذر التحقق من الشهادة.')
      setError(message)
      throw new Error(message)
    } finally {
      setIsSubmitting(false)
    }
  }, [])

  const downloadCertificate = useCallback(async (certificate) => {
    const sessionId = certificate?.sessionId
    if (!sessionId) {
      throw new Error('هذه الشهادة بلا معرّف جلسة. جرّبي التحديث أو حمّليها من صفحة النتائج.')
    }

    setIsSubmitting(true)
    setError('')
    setSuccessMessage('')

    try {
      await downloadSessionCertificate(sessionId)
      setSuccessMessage('تم تنزيل شهادة PDF.')
    } catch (requestError) {
      const message = getApiErrorMessage(requestError, 'تعذر تنزيل الشهادة.')
      setError(message)
      throw new Error(message)
    } finally {
      setIsSubmitting(false)
    }
  }, [])

  const lookupBySession = useCallback(async (sessionId) => {
    const id = String(sessionId || '').trim()
    if (!id) return null

    setIsSubmitting(true)
    setError('')
    setSuccessMessage('')

    try {
      await getSessionCertificate(id)
      setSuccessMessage('تم تنزيل شهادة الجلسة.')
      return true
    } catch (requestError) {
      const message = getApiErrorMessage(requestError, 'تعذر جلب شهادة هذه الجلسة.')
      setError(message)
      throw new Error(message)
    } finally {
      setIsSubmitting(false)
    }
  }, [])

  const regenerateCertificate = useCallback(
    async (certificateId) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        const created = await regenerateCertificateRequest(certificateId)
        upsertCertificate(created)
        setSuccessMessage('تم إصدار شهادة جديدة.')
        return created
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إعادة إصدار الشهادة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [upsertCertificate],
  )

  const revokeCertificate = useCallback(
    async (certificateId, reason) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        const updated = await revokeCertificateRequest(certificateId, reason)
        upsertCertificate(updated)
        setSuccessMessage('تم إلغاء الشهادة.')
        return updated
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إلغاء الشهادة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [upsertCertificate],
  )

  return {
    certificates: filteredCertificates,
    allCount: enrichedCertificates.length,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    verifyResult,
    verifyCertificate,
    downloadCertificate,
    lookupBySession,
    regenerateCertificate,
    revokeCertificate,
    refetch: fetchCertificates,
  }
}
