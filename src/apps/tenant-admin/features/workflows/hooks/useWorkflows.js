import { useCallback, useEffect, useMemo, useState } from 'react'
import { getSessionResult } from '@/apps/evaluator/features/result-publication/services/resultPublicationService.js'
import { listExams } from '../../exams/services/examService.js'
import { listExamSessions } from '../../test-sessions/services/examSessionAdminService.js'
import {
  buildWorkflowStats,
  getApiErrorMessage,
} from '../mappers/workflowMapper.js'
import {
  approveWorkflow as approveWorkflowRequest,
  createWorkflow as createWorkflowRequest,
  listWorkflows,
  rejectWorkflow as rejectWorkflowRequest,
} from '../services/workflowService.js'

const PAGE_SIZE = 15

function resolveResultId(result) {
  return result?.resultId || result?.raw?.result?.result_id || result?.raw?.result?.id || null
}

export function useWorkflows() {
  const [workflows, setWorkflows] = useState([])
  const [exams, setExams] = useState([])
  const [completedSessions, setCompletedSessions] = useState([])
  const [pagination, setPagination] = useState({
    currentPage: 1,
    perPage: PAGE_SIZE,
    total: 0,
    lastPage: 1,
  })
  const [counts, setCounts] = useState({ total: 0, pending: 0, approved: 0 })
  const [page, setPage] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')

  const fetchWorkflows = useCallback(async () => {
    setIsLoading(true)
    setError('')

    const workflowType = typeFilter !== 'all' ? typeFilter : undefined
    const status = statusFilter !== 'all' ? statusFilter : undefined

    try {
      const [listResult, totalResult, pendingResult, approvedResult] = await Promise.allSettled([
        listWorkflows({
          page,
          perPage: PAGE_SIZE,
          status,
          workflowType,
        }),
        listWorkflows({ page: 1, perPage: 1, workflowType }),
        listWorkflows({ page: 1, perPage: 1, status: 'pending', workflowType }),
        listWorkflows({ page: 1, perPage: 1, status: 'approved', workflowType }),
      ])

      if (listResult.status !== 'fulfilled') {
        throw listResult.reason
      }

      setWorkflows(listResult.value.items)
      setPagination(listResult.value.meta)
      setCounts({
        total: totalResult.status === 'fulfilled' ? totalResult.value.meta.total : listResult.value.meta.total,
        pending: pendingResult.status === 'fulfilled' ? pendingResult.value.meta.total : 0,
        approved: approvedResult.status === 'fulfilled' ? approvedResult.value.meta.total : 0,
      })
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل طلبات سير العمل.'))
      setWorkflows([])
    } finally {
      setIsLoading(false)
    }
  }, [page, statusFilter, typeFilter])

  const loadExams = useCallback(async () => {
    try {
      const data = await listExams()
      setExams(data)
    } catch {
      setExams([])
    }
  }, [])

  const loadCompletedSessions = useCallback(async () => {
    try {
      const { items } = await listExamSessions({ status: 'completed', perPage: 50 })
      setCompletedSessions(items)
    } catch {
      setCompletedSessions([])
    }
  }, [])

  useEffect(() => {
    fetchWorkflows()
  }, [fetchWorkflows])

  useEffect(() => {
    loadExams()
    loadCompletedSessions()
  }, [loadExams, loadCompletedSessions])

  useEffect(() => {
    if (!successMessage) return undefined
    const timer = setTimeout(() => setSuccessMessage(''), 4000)
    return () => clearTimeout(timer)
  }, [successMessage])

  const filteredWorkflows = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return workflows

    return workflows.filter((workflow) => {
      return (
        String(workflow.workflowId).toLowerCase().includes(query) ||
        String(workflow.typeLabel).toLowerCase().includes(query) ||
        String(workflow.description).toLowerCase().includes(query) ||
        String(workflow.resourceId).toLowerCase().includes(query) ||
        String(workflow.resourceTypeLabel).toLowerCase().includes(query)
      )
    })
  }, [workflows, searchQuery])

  const stats = useMemo(() => buildWorkflowStats(counts), [counts])

  const handleStatusFilterChange = useCallback((value) => {
    setStatusFilter(value)
    setPage(1)
  }, [])

  const handleTypeFilterChange = useCallback((value) => {
    setTypeFilter(value)
    setPage(1)
  }, [])

  const createWorkflow = useCallback(
    async (form) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        let payload = { ...form }

        if (form.workflowType === 'result_publication') {
          const result = await getSessionResult(form.resourceId)
          const resultId = resolveResultId(result)
          if (!resultId) {
            throw new Error('لا توجد نتيجة تقييم جاهزة لهذه الجلسة. أكمل التصحيح أولاً ثم أنشئ طلب النشر.')
          }
          payload = {
            ...form,
            resourceType: 'assessment_result',
            resourceId: resultId,
          }
        }

        await createWorkflowRequest(payload)
        setSuccessMessage('تم إنشاء طلب سير العمل بنجاح.')
        await fetchWorkflows()
      } catch (requestError) {
        const message =
          !requestError?.response && requestError?.message?.startsWith('تعذر')
            ? requestError.message
            : getApiErrorMessage(requestError, 'تعذر إنشاء سير العمل.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchWorkflows],
  )

  const approveWorkflow = useCallback(
    async (workflowId) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await approveWorkflowRequest(workflowId)
        setSuccessMessage('تم اعتماد طلب سير العمل.')
        await fetchWorkflows()
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر اعتماد سير العمل.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchWorkflows],
  )

  const rejectWorkflow = useCallback(
    async (workflowId) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await rejectWorkflowRequest(workflowId)
        setSuccessMessage('تم رفض طلب سير العمل.')
        await fetchWorkflows()
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر رفض سير العمل.')
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchWorkflows],
  )

  return {
    workflows: filteredWorkflows,
    exams,
    completedSessions,
    stats,
    pagination,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter: handleStatusFilterChange,
    typeFilter,
    setTypeFilter: handleTypeFilterChange,
    page,
    setPage,
    createWorkflow,
    approveWorkflow,
    rejectWorkflow,
    refetch: fetchWorkflows,
  }
}
