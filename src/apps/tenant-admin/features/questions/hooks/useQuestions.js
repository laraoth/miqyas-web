import { useCallback, useEffect, useMemo, useState } from 'react'
import { listCompetencyTree } from '../../competencies/services/competencyService.js'
import { listCategoryTree } from '../../question-categories/services/categoryService.js'
import {
  buildQuestionStats,
  getApiErrorMessage,
} from '../mappers/questionMapper.js'
import {
  approveQuestionVersion,
  bootstrapQuestionPsychometrics,
  bulkImportQuestions as bulkImportQuestionsRequest,
  createQuestion as createQuestionRequest,
  deleteQuestion as deleteQuestionRequest,
  ensureQuestionVersionId,
  linkQuestionCompetency,
  listQuestionCompetencies,
  listQuestions,
  updateQuestion as updateQuestionRequest,
  updateQuestionPsychometrics,
} from '../services/questionService.js'

function filterQuestions(questions, { searchQuery, categoryFilter, typeFilter, difficultyFilter }) {
  const query = searchQuery.trim().toLowerCase()

  return questions.filter((question) => {
    if (categoryFilter !== 'all' && question.categoryId !== categoryFilter) {
      return false
    }

    if (typeFilter !== 'all' && question.type !== typeFilter) {
      return false
    }

    if (
      difficultyFilter !== 'all' &&
      String(question.difficultyLevel) !== difficultyFilter
    ) {
      return false
    }

    if (!query) {
      return true
    }

    return (
      question.title.toLowerCase().includes(query) ||
      question.questionText.toLowerCase().includes(query) ||
      question.stem.toLowerCase().includes(query)
    )
  })
}

export function useQuestions() {
  const [questions, setQuestions] = useState([])
  const [categories, setCategories] = useState([])
  const [competencies, setCompetencies] = useState([])
  const [pagination, setPagination] = useState({
    currentPage: 1,
    perPage: 15,
    total: 0,
    lastPage: 1,
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [difficultyFilter, setDifficultyFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [bulkImportResult, setBulkImportResult] = useState(null)

  const fetchCategories = useCallback(async () => {
    try {
      const data = await listCategoryTree()
      setCategories(data)
    } catch {
      setCategories([])
    }
  }, [])

  const fetchCompetencies = useCallback(async () => {
    try {
      const data = await listCompetencyTree()
      setCompetencies(data)
    } catch {
      setCompetencies([])
    }
  }, [])

  const fetchQuestions = useCallback(async (page = 1) => {
    setIsLoading(true)
    setError('')

    try {
      const data = await listQuestions({ page, perPage: 15 })
      setQuestions(data.items)
      setPagination(data.meta)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل الأسئلة.'))
      setQuestions([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchCategories()
    fetchCompetencies()
  }, [fetchCategories, fetchCompetencies])

  useEffect(() => {
    fetchQuestions(pagination.currentPage)
  }, [pagination.currentPage, fetchQuestions])

  useEffect(() => {
    if (!successMessage) return undefined

    const timer = setTimeout(() => setSuccessMessage(''), 4000)
    return () => clearTimeout(timer)
  }, [successMessage])

  const categoryNameById = useMemo(() => {
    const map = new Map()
    for (const category of categories) {
      map.set(category.id, category.name)
    }
    return map
  }, [categories])

  const competencyNameById = useMemo(() => {
    const map = new Map()
    for (const competency of competencies) {
      map.set(competency.id, competency.name)
    }
    return map
  }, [competencies])

  const getCategoryName = useCallback(
    (categoryId) => categoryNameById.get(categoryId) ?? '—',
    [categoryNameById],
  )

  const getCompetencyName = useCallback(
    (competencyId) => competencyNameById.get(competencyId) ?? '—',
    [competencyNameById],
  )

  const categoryFilterOptions = useMemo(
    () => [
      { value: 'all', label: 'كل التصنيفات' },
      ...categories.map((category) => ({
        value: category.id,
        label: category.name,
      })),
    ],
    [categories],
  )

  const filteredQuestions = useMemo(
    () =>
      filterQuestions(questions, {
        searchQuery,
        categoryFilter,
        typeFilter,
        difficultyFilter,
      }),
    [questions, searchQuery, categoryFilter, typeFilter, difficultyFilter],
  )

  const stats = useMemo(
    () => buildQuestionStats(questions, pagination),
    [questions, pagination],
  )

  const setPage = useCallback((page) => {
    setPagination((current) => ({ ...current, currentPage: page }))
  }, [])

  const createQuestion = useCallback(
    async (form) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        const created = await createQuestionRequest(form)
        if (created?.versionId) {
          try {
            await bootstrapQuestionPsychometrics(created.versionId)
          } catch {
            // Approval may be required first; bootstrap runs again after approve.
          }
        }
        await fetchQuestions(1)
        setPagination((current) => ({ ...current, currentPage: 1 }))
        setSuccessMessage('تم إنشاء السؤال. أكمل ربط الكفاءة ثم اعتماد النسخة.')
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر إنشاء السؤال.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchQuestions],
  )

  const updateQuestion = useCallback(
    async (question, form) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await updateQuestionRequest(question.id, form)
        await fetchQuestions(pagination.currentPage)
        setSuccessMessage('تم تحديث السؤال بنجاح. إن وُلدت نسخة جديدة، أعد الاعتماد والقياس.')
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر تحديث السؤال.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchQuestions, pagination.currentPage],
  )

  const deleteQuestion = useCallback(
    async (question) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await deleteQuestionRequest(question.id)
        await fetchQuestions(pagination.currentPage)
        setSuccessMessage('تم حذف السؤال بنجاح.')
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر حذف السؤال.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchQuestions, pagination.currentPage],
  )

  const linkCompetency = useCallback(
    async (question, form) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await linkQuestionCompetency(question.id, form)
        setSuccessMessage('تم ربط الكفاءة بالسؤال.')
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر ربط الكفاءة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [],
  )

  const loadQuestionCompetencies = useCallback(async (questionId) => {
    return listQuestionCompetencies(questionId)
  }, [])

  const approveVersion = useCallback(
    async (question) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        const versionId = await ensureQuestionVersionId(question)
        await approveQuestionVersion(versionId)
        try {
          await bootstrapQuestionPsychometrics(versionId)
          setSuccessMessage(
            'تم اعتماد السؤال وتفعيل القياس النفسي. صار قابل للاختيار في الجلسات الجديدة.',
          )
        } catch {
          setSuccessMessage('تم اعتماد النسخة.')
          setError(
            'تفعيل القياس النفسي فشل. افتحي «قياس نفسي» من قائمة السؤال وأدخلي القيم الافتراضية.',
          )
        }
        await fetchQuestions(pagination.currentPage)
      } catch (requestError) {
        const message =
          requestError?.response
            ? getApiErrorMessage(requestError, 'تعذر اعتماد نسخة السؤال.')
            : requestError?.message || 'تعذر اعتماد نسخة السؤال.'
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchQuestions, pagination.currentPage],
  )

  const setPsychometrics = useCallback(
    async (question, form) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        const versionId = await ensureQuestionVersionId(question)
        await updateQuestionPsychometrics(versionId, form)
        await fetchQuestions(pagination.currentPage)
        setSuccessMessage('تم حفظ القياس النفسي للسؤال.')
      } catch (requestError) {
        const message =
          requestError?.response
            ? getApiErrorMessage(requestError, 'تعذر حفظ القياس النفسي.')
            : requestError?.message || 'تعذر حفظ القياس النفسي.'
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchQuestions, pagination.currentPage],
  )

  const bulkImportQuestions = useCallback(
    async (file) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')
      setBulkImportResult(null)

      try {
        const result = await bulkImportQuestionsRequest(file)
        setBulkImportResult(result)
        await fetchQuestions(1)
        setPagination((current) => ({ ...current, currentPage: 1 }))
        setSuccessMessage(
          `الاستيراد: ناجح ${result.successful} من ${result.total}${
            result.failed ? ` (فشل ${result.failed})` : ''
          }.`,
        )
        return result
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر استيراد الأسئلة.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchQuestions],
  )

  return {
    questions: filteredQuestions,
    categories,
    competencies,
    categoryFilterOptions,
    getCategoryName,
    getCompetencyName,
    stats,
    pagination,
    setPage,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    typeFilter,
    setTypeFilter,
    difficultyFilter,
    setDifficultyFilter,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    bulkImportResult,
    createQuestion,
    updateQuestion,
    deleteQuestion,
    linkCompetency,
    loadQuestionCompetencies,
    approveVersion,
    setPsychometrics,
    bulkImportQuestions,
    refetch: fetchQuestions,
  }
}
