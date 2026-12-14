import { useCallback, useEffect, useRef, useState } from 'react'
import {
  getApiErrorMessage,
  secondsSince,
} from '../mappers/candidateExamSessionMapper.js'
import {
  completeExamSession,
  getCurrentQuestion,
  getExamSession,
  sendExamSessionHeartbeat,
  startExamSession,
  submitExamSessionResponse,
} from '../services/candidateExamSessionService.js'

const HEARTBEAT_INTERVAL_MS = 25000

async function withCurrentQuestion(session, sessionId) {
  if (!session?.sessionItemId) {
    return { ...session, question: session?.question ?? null }
  }

  // Session payload sometimes already embeds the question.
  if (session.question?.text || session.question?.choices?.length) {
    return session
  }

  try {
    const question = await getCurrentQuestion(sessionId)
    return { ...session, question: question ?? null }
  } catch {
    return { ...session, question: session.question ?? null }
  }
}

export function useStartExamSession() {
  const [isStarting, setIsStarting] = useState(false)
  const [error, setError] = useState('')

  const start = useCallback(async (examId) => {
    setIsStarting(true)
    setError('')

    try {
      const session = await startExamSession(examId)
      return session
    } catch (requestError) {
      const message = getApiErrorMessage(requestError, 'تعذر بدء جلسة الامتحان.')
      setError(message)
      throw new Error(message)
    } finally {
      setIsStarting(false)
    }
  }, [])

  return { start, isStarting, error, setError }
}

export function useExamSession(sessionId) {
  const [session, setSession] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const questionShownAtRef = useRef(Date.now())
  const lastItemIdRef = useRef(null)
  const questionCacheRef = useRef({ itemId: null, question: null })

  const trackItemChange = useCallback((data) => {
    if (data?.sessionItemId && data.sessionItemId !== lastItemIdRef.current) {
      lastItemIdRef.current = data.sessionItemId
      questionShownAtRef.current = Date.now()
    }
  }, [])

  const mergeSession = useCallback(async (nextSession, { preferCachedQuestion = false } = {}) => {
    if (!nextSession) return null

    const sameItem =
      preferCachedQuestion &&
      nextSession.sessionItemId &&
      questionCacheRef.current.itemId === nextSession.sessionItemId &&
      questionCacheRef.current.question

    let enriched = nextSession
    if (sameItem && !nextSession.question?.text) {
      enriched = { ...nextSession, question: questionCacheRef.current.question }
    } else {
      enriched = await withCurrentQuestion(nextSession, sessionId)
    }

    if (enriched.sessionItemId && enriched.question) {
      questionCacheRef.current = {
        itemId: enriched.sessionItemId,
        question: enriched.question,
      }
    } else if (!enriched.sessionItemId) {
      questionCacheRef.current = { itemId: null, question: null }
    }

    trackItemChange(enriched)
    return enriched
  }, [sessionId, trackItemChange])

  const refetch = useCallback(async () => {
    if (!sessionId) {
      setSession(null)
      setIsLoading(false)
      return null
    }

    setIsLoading(true)
    setError('')

    try {
      const data = await getExamSession(sessionId)
      const enriched = await mergeSession(data)
      setSession(enriched)
      return enriched
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل الجلسة.'))
      setSession(null)
      return null
    } finally {
      setIsLoading(false)
    }
  }, [mergeSession, sessionId])

  useEffect(() => {
    refetch()
  }, [refetch])

  useEffect(() => {
    if (!sessionId || session?.state === 'completed') return undefined

    const tick = async () => {
      try {
        const data = await sendExamSessionHeartbeat(sessionId)
        const enriched = await mergeSession(data, { preferCachedQuestion: true })
        setSession(enriched)
      } catch {
        // Heartbeat failures should not block answering.
      }
    }

    const timer = setInterval(tick, HEARTBEAT_INTERVAL_MS)
    tick()
    return () => clearInterval(timer)
  }, [mergeSession, sessionId, session?.state])

  const recoverSessionAfterMutation = useCallback(
    async ({
      previousRespondedCount = 0,
      expectComplete = false,
    } = {}) => {
      try {
        const refreshed = await getExamSession(sessionId)
        const enriched = await mergeSession(refreshed)

        if (expectComplete && enriched?.state === 'completed') {
          return enriched
        }

        if (
          !expectComplete &&
          (enriched?.respondedCount > previousRespondedCount ||
            (!enriched?.hasCurrentItem && enriched?.state === 'in_progress') ||
            enriched?.state === 'completed')
        ) {
          return enriched
        }
      } catch {
        // Ignore recovery failures; caller keeps original error.
      }

      return null
    },
    [mergeSession, sessionId],
  )

  const submitMcq = useCallback(
    async (selectedOptionId) => {
      if (!session?.sessionItemId) {
        throw new Error('لا يوجد سؤال حالي في الجلسة.')
      }

      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')
      const previousRespondedCount = session.respondedCount ?? 0

      try {
        const updated = await submitExamSessionResponse(sessionId, {
          responseType: 'mcq',
          sessionItemId: session.sessionItemId,
          selectedOptionIds: [selectedOptionId],
          timeSpentSeconds: Math.max(
            1,
            Math.floor((Date.now() - questionShownAtRef.current) / 1000),
          ),
          timeElapsedFromStartSeconds: secondsSince(session.startedAt),
        })

        let next = await mergeSession(updated)

        // Some APIs clear `current` after answer; refetch to load next item if any.
        if (!next?.hasCurrentItem && next?.state === 'in_progress') {
          const refreshed = await getExamSession(sessionId)
          next = await mergeSession(refreshed)
        }

        setSession(next)
        setSuccessMessage('تم إرسال الإجابة.')
        return next
      } catch (requestError) {
        const recovered = await recoverSessionAfterMutation({
          previousRespondedCount,
        })
        if (recovered) {
          setSession(recovered)
          setError('')
          setSuccessMessage('تم إرسال الإجابة.')
          return recovered
        }

        const message = getApiErrorMessage(requestError, 'تعذر إرسال الإجابة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [mergeSession, recoverSessionAfterMutation, session, sessionId],
  )

  const submitShortAnswer = useCallback(
    async (answerText) => {
      if (!session?.sessionItemId) {
        throw new Error('لا يوجد سؤال حالي في الجلسة.')
      }

      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')
      const previousRespondedCount = session.respondedCount ?? 0

      try {
        const updated = await submitExamSessionResponse(sessionId, {
          responseType: 'short_answer',
          sessionItemId: session.sessionItemId,
          answerText,
          timeSpentSeconds: Math.max(
            1,
            Math.floor((Date.now() - questionShownAtRef.current) / 1000),
          ),
          timeElapsedFromStartSeconds: secondsSince(session.startedAt),
        })

        let next = await mergeSession(updated)

        if (!next?.hasCurrentItem && next?.state === 'in_progress') {
          const refreshed = await getExamSession(sessionId)
          next = await mergeSession(refreshed)
        }

        setSession(next)
        setSuccessMessage('تم إرسال الإجابة.')
        return next
      } catch (requestError) {
        const recovered = await recoverSessionAfterMutation({
          previousRespondedCount,
        })
        if (recovered) {
          setSession(recovered)
          setError('')
          setSuccessMessage('تم إرسال الإجابة.')
          return recovered
        }

        const message = getApiErrorMessage(requestError, 'تعذر إرسال الإجابة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [mergeSession, recoverSessionAfterMutation, session, sessionId],
  )

  const complete = useCallback(async () => {
    setIsSubmitting(true)
    setError('')
    setSuccessMessage('')

    try {
      const updated = await completeExamSession(sessionId)
      setSession(updated)
      setSuccessMessage('تم إنهاء الجلسة بنجاح.')
      return updated
    } catch (requestError) {
      const recovered = await recoverSessionAfterMutation({ expectComplete: true })
      if (recovered) {
        setSession(recovered)
        setError('')
        setSuccessMessage('تم إنهاء الجلسة بنجاح.')
        return recovered
      }

      const message = getApiErrorMessage(requestError, 'تعذر إنهاء الجلسة.')
      setError(message)
      throw new Error(message)
    } finally {
      setIsSubmitting(false)
    }
  }, [recoverSessionAfterMutation, sessionId])

  return {
    session,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    refetch,
    submitMcq,
    submitShortAnswer,
    complete,
  }
}
