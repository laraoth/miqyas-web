import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  buildCompetencyStats,
  getApiErrorMessage,
} from '../mappers/competencyMapper.js'
import {
  createCompetency as createCompetencyRequest,
  deleteCompetency as deleteCompetencyRequest,
  listCompetencyTree,
  moveCompetency as moveCompetencyRequest,
} from '../services/competencyService.js'

function filterCompetencies(competencies, { searchQuery, statusFilter }) {
  const query = searchQuery.trim().toLowerCase()

  return competencies.filter((competency) => {
    if (statusFilter !== 'all' && competency.status !== statusFilter) {
      return false
    }

    if (!query) {
      return true
    }

    return (
      competency.name.toLowerCase().includes(query) ||
      competency.description.toLowerCase().includes(query)
    )
  })
}

export function useCompetencies() {
  const [allCompetencies, setAllCompetencies] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const fetchCompetencies = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const data = await listCompetencyTree()
      setAllCompetencies(data)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل الكفاءات.'))
      setAllCompetencies([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchCompetencies()
  }, [fetchCompetencies])

  useEffect(() => {
    if (!successMessage) return undefined

    const timer = setTimeout(() => setSuccessMessage(''), 4000)
    return () => clearTimeout(timer)
  }, [successMessage])

  const competencies = useMemo(
    () => filterCompetencies(allCompetencies, { searchQuery, statusFilter }),
    [allCompetencies, searchQuery, statusFilter],
  )

  const stats = useMemo(() => buildCompetencyStats(allCompetencies), [allCompetencies])

  const createCompetency = useCallback(
    async (form) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await createCompetencyRequest(form)
        await fetchCompetencies()
        setSuccessMessage('تم إنشاء الكفاءة بنجاح.')
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إنشاء الكفاءة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchCompetencies],
  )

  const moveCompetency = useCallback(
    async (competency, form) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await moveCompetencyRequest(competency.id, form)
        await fetchCompetencies()
        setSuccessMessage('تم نقل الكفاءة بنجاح.')
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر نقل الكفاءة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchCompetencies],
  )

  const deleteCompetency = useCallback(
    async (competency) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await deleteCompetencyRequest(competency.id)
        await fetchCompetencies()
        setSuccessMessage('تم حذف الكفاءة بنجاح.')
      } catch (requestError) {
        const message = getApiErrorMessage(
          requestError,
          'تعذر حذف الكفاءة. تأكد أنها لا تحتوي على كفاءات فرعية أو أسئلة مرتبطة.',
        )
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchCompetencies],
  )

  return {
    competencies,
    allCompetencies,
    stats,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    createCompetency,
    moveCompetency,
    deleteCompetency,
    refetch: fetchCompetencies,
  }
}
