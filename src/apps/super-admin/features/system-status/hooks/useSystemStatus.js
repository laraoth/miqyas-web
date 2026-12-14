import { useCallback, useEffect, useState } from 'react'
import { getApiErrorMessage } from '../mappers/systemStatusMapper.js'
import { getSystemStatus } from '../services/systemStatusService.js'

const EMPTY_STATUS = {
  overall: null,
  services: [],
  metrics: [],
  availabilityRows: [],
  dashboardItems: [],
}

export function useSystemStatus() {
  const [status, setStatus] = useState(EMPTY_STATUS)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchStatus = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const data = await getSystemStatus()
      setStatus(data)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر جلب حالة النظام.'))
      setStatus(EMPTY_STATUS)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchStatus()
  }, [fetchStatus])

  return {
    overall: status.overall,
    services: status.services,
    metrics: status.metrics,
    availabilityRows: status.availabilityRows,
    dashboardItems: status.dashboardItems,
    isLoading,
    error,
    refetch: fetchStatus,
  }
}
