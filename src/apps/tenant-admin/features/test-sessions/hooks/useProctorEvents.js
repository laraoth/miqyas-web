import { useCallback, useEffect, useState } from 'react'
import { getApiErrorMessage } from '../mappers/examSessionAdminMapper.js'
import {
  ingestProctorEvent as ingestProctorEventRequest,
  listProctorEvents,
} from '../services/examSessionAdminService.js'

export function useProctorEvents(sessionId, { enabled = true } = {}) {
  const [events, setEvents] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const fetchEvents = useCallback(async () => {
    if (!sessionId || !enabled) {
      setEvents([])
      setError('')
      return []
    }

    setIsLoading(true)
    setError('')

    try {
      const data = await listProctorEvents(sessionId)
      setEvents(data)
      return data
    } catch (requestError) {
      const message = getApiErrorMessage(requestError, 'تعذر تحميل أحداث المراقبة.')
      setError(message)
      setEvents([])
      return []
    } finally {
      setIsLoading(false)
    }
  }, [sessionId, enabled])

  useEffect(() => {
    fetchEvents()
  }, [fetchEvents])

  const ingestEvent = useCallback(
    async (form) => {
      if (!sessionId) return null

      setIsSubmitting(true)
      setError('')

      try {
        await ingestProctorEventRequest(sessionId, form)
        await fetchEvents()
        return true
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر تسجيل حدث المراقبة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [sessionId, fetchEvents],
  )

  return {
    events,
    isLoading,
    isSubmitting,
    error,
    refetch: fetchEvents,
    ingestEvent,
  }
}
