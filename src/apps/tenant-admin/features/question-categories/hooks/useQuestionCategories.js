import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  buildCategoryStats,
  getApiErrorMessage,
} from '../mappers/categoryMapper.js'
import {
  createCategory as createCategoryRequest,
  deleteCategory as deleteCategoryRequest,
  listCategoryTree,
  moveCategory as moveCategoryRequest,
} from '../services/categoryService.js'

function filterCategories(categories, { searchQuery, statusFilter }) {
  const query = searchQuery.trim().toLowerCase()

  return categories.filter((category) => {
    if (statusFilter !== 'all' && category.status !== statusFilter) {
      return false
    }

    if (!query) {
      return true
    }

    return (
      category.name.toLowerCase().includes(query) ||
      category.description.toLowerCase().includes(query) ||
      category.categoryCode.toLowerCase().includes(query)
    )
  })
}

export function useQuestionCategories() {
  const [allCategories, setAllCategories] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const fetchCategories = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const data = await listCategoryTree()
      setAllCategories(data)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل تصنيفات الأسئلة.'))
      setAllCategories([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  useEffect(() => {
    if (!successMessage) return undefined

    const timer = setTimeout(() => setSuccessMessage(''), 4000)
    return () => clearTimeout(timer)
  }, [successMessage])

  const categories = useMemo(
    () => filterCategories(allCategories, { searchQuery, statusFilter }),
    [allCategories, searchQuery, statusFilter],
  )

  const stats = useMemo(() => buildCategoryStats(allCategories), [allCategories])

  const createCategory = useCallback(
    async (form) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await createCategoryRequest(form)
        await fetchCategories()
        setSuccessMessage('تم إنشاء التصنيف بنجاح.')
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إنشاء التصنيف.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchCategories],
  )

  const moveCategory = useCallback(
    async (category, form) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await moveCategoryRequest(category.id, form)
        await fetchCategories()
        setSuccessMessage('تم نقل التصنيف بنجاح.')
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر نقل التصنيف.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchCategories],
  )

  const deleteCategory = useCallback(
    async (category) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await deleteCategoryRequest(category.id)
        await fetchCategories()
        setSuccessMessage('تم حذف التصنيف بنجاح.')
      } catch (requestError) {
        const message = getApiErrorMessage(
          requestError,
          'تعذر حذف التصنيف. تأكد أنه لا يحتوي على تصنيفات فرعية أو أسئلة مرتبطة.',
        )
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchCategories],
  )

  return {
    categories,
    allCategories,
    stats,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    createCategory,
    moveCategory,
    deleteCategory,
    refetch: fetchCategories,
  }
}
