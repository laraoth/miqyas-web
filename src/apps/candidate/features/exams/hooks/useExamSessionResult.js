import { useCallback, useEffect, useRef, useState } from 'react'
import { getApiErrorMessage } from '../mappers/candidateExamSessionMapper.js'
import { getExamSession, getExamSessionResult } from '../services/candidateExamSessionService.js'

const POLL_INTERVAL_MS = 2000
const MAX_POLLS = 20

export function useExamSessionResult(sessionId) {
  const [session, setSession] = useState(null)
  const [result, setResult] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isCalculating, setIsCalculating] = useState(false)
  const [error, setError] = useState('')
  const pollCountRef = useRef(0)

  const fetchResult = useCallback(
    async ({ silent = false } = {}) => {
      if (!sessionId) {
        setSession(null)
        setResult(null)
        setIsCalculating(false)
        setIsLoading(false)
        return
      }

      if (!silent) {
        setIsLoading(true)
      }
      setError('')

      try {
        const [sessionResult, examResult] = await Promise.allSettled([
          getExamSession(sessionId),
          getExamSessionResult(sessionId),
        ])

        if (sessionResult.status === 'fulfilled') {
          setSession(sessionResult.value)
        } else {
          setSession(null)
        }

        if (examResult.status === 'fulfilled') {
          const nextResult = examResult.value
          setResult(nextResult)
          setIsCalculating(Boolean(nextResult?.calculating))
        } else if (sessionResult.status !== 'fulfilled') {
          throw sessionResult.reason ?? examResult.reason
        } else {
          throw examResult.reason
        }
      } catch (requestError) {
        setError(getApiErrorMessage(requestError, 'تعذر تحميل نتيجة الجلسة.'))
        setResult(null)
        setIsCalculating(false)
      } finally {
        setIsLoading(false)
      }
    },
    [sessionId],
  )

  const refetch = useCallback(async () => {
    pollCountRef.current = 0
    await fetchResult({ silent: false })
  }, [fetchResult])

  useEffect(() => {
    pollCountRef.current = 0
    fetchResult({ silent: false })
  }, [fetchResult])

  useEffect(() => {
    if (!result?.calculating) return undefined
    if (pollCountRef.current >= MAX_POLLS) {
      setIsCalculating(false)
      setResult((current) =>
        current?.calculating ? { ...current, calculating: false } : current,
      )
      return undefined
    }

    const timer = window.setTimeout(() => {
      pollCountRef.current += 1
      fetchResult({ silent: true })
    }, POLL_INTERVAL_MS)

    return () => window.clearTimeout(timer)
  }, [result, fetchResult])

  return {
    session,
    result,
    isLoading,
    isCalculating: isCalculating && Boolean(result?.calculating),
    error,
    refetch,
  }
}
