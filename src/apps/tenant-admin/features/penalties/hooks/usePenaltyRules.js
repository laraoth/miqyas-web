import { useCallback, useEffect, useState } from 'react'
import { getApiErrorMessage } from '../mappers/penaltyRuleMapper.js'
import {
  activatePenaltyRule,
  createPenaltyRule,
  deactivatePenaltyRule,
  deletePenaltyRule,
  getPenaltyRule,
  listPenaltyRules,
  updatePenaltyRule,
} from '../services/penaltyRuleService.js'

export function usePenaltyRules() {
  const [rules, setRules] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const fetchRules = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const data = await listPenaltyRules()
      setRules(data)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل قواعد العقوبات.'))
      setRules([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchRules()
  }, [fetchRules])

  const fetchRuleDetails = useCallback(async (ruleId) => {
    try {
      return await getPenaltyRule(ruleId)
    } catch (requestError) {
      throw new Error(getApiErrorMessage(requestError, 'تعذر تحميل تفاصيل القاعدة.'))
    }
  }, [])

  const createRule = useCallback(
    async (form) => {
      setIsSubmitting(true)
      setError('')

      try {
        const created = await createPenaltyRule(form)
        await fetchRules()
        return created
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إنشاء قاعدة العقوبة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchRules],
  )

  const updateRule = useCallback(
    async (ruleId, form) => {
      setIsSubmitting(true)
      setError('')

      try {
        const updated = await updatePenaltyRule(ruleId, form)
        await fetchRules()
        return updated
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر تحديث قاعدة العقوبة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchRules],
  )

  const removeRule = useCallback(
    async (ruleId) => {
      setIsSubmitting(true)
      setError('')

      try {
        await deletePenaltyRule(ruleId)
        await fetchRules()
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر حذف قاعدة العقوبة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchRules],
  )

  const activateRule = useCallback(
    async (ruleId) => {
      setIsSubmitting(true)
      setError('')

      try {
        const updated = await activatePenaltyRule(ruleId)
        await fetchRules()
        return updated
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر تفعيل قاعدة العقوبة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchRules],
  )

  const deactivateRule = useCallback(
    async (ruleId) => {
      setIsSubmitting(true)
      setError('')

      try {
        const updated = await deactivatePenaltyRule(ruleId)
        await fetchRules()
        return updated
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إلغاء تفعيل قاعدة العقوبة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchRules],
  )

  return {
    rules,
    isLoading,
    error,
    isSubmitting,
    refetch: fetchRules,
    fetchRuleDetails,
    createRule,
    updateRule,
    removeRule,
    activateRule,
    deactivateRule,
  }
}
