import { useCallback, useEffect, useState } from 'react'
import { getApiErrorMessage } from '../mappers/sanctionMapper.js'
import {
  listSessionSanctions,
  voidSanction as voidSanctionRequest,
} from '../services/sanctionService.js'

export function useSessionSanctionList(sessionId, context = {}, { enabled = true } = {}) {
  const [sanctions, setSanctions] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const fetchSanctions = useCallback(async () => {
    if (!sessionId || !enabled) {
      setSanctions([])
      setError('')
      return []
    }

    setIsLoading(true)
    setError('')
    setSuccessMessage('')

    try {
      const items = await listSessionSanctions(sessionId, {
        sessionId,
        candidateId: context.candidateId,
        candidateName: context.candidateName,
      })
      setSanctions(items)
      return items
    } catch (requestError) {
      const message = getApiErrorMessage(requestError, 'تعذر تحميل عقوبات الجلسة.')
      setError(message)
      setSanctions([])
      return []
    } finally {
      setIsLoading(false)
    }
  }, [context.candidateId, context.candidateName, enabled, sessionId])

  useEffect(() => {
    fetchSanctions()
  }, [fetchSanctions])

  const voidSanction = useCallback(
    async (sanctionId, reason) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        const updated = await voidSanctionRequest(sanctionId, reason)
        setSanctions((current) =>
          current.map((item) =>
            item.id === sanctionId
              ? {
                  ...item,
                  ...updated,
                  id: item.id,
                  status: 'voided',
                  voidReason: reason,
                  candidateName: item.candidateName,
                  sessionId: item.sessionId,
                }
              : item,
          ),
        )
        setSuccessMessage('تم إلغاء العقوبة.')
        return updated
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إلغاء العقوبة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [],
  )

  return {
    sanctions,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    refetch: fetchSanctions,
    voidSanction,
  }
}
