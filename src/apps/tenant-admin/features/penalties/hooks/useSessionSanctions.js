import { useCallback, useEffect, useMemo, useState } from 'react'
import { listExams } from '../../exams/services/examService.js'
import {
  listExamSessions,
} from '../../test-sessions/services/examSessionAdminService.js'
import { mapUiStatusToApiStatus } from '../../test-sessions/mappers/examSessionAdminMapper.js'
import { listUsers } from '../../users/services/userService.js'
import { getApiErrorMessage } from '../mappers/sanctionMapper.js'
import { listSessionSanctions, voidSanction as voidSanctionRequest } from '../services/sanctionService.js'

function enrichSession(session, exams, users) {
  if (!session) return session

  const exam = exams.find((item) => item.id === session.assessmentId)
  const user = users.find((item) => item.id === session.userId)
  const composedUserName = [user?.firstName, user?.lastName].filter(Boolean).join(' ').trim()

  return {
    ...session,
    assessmentName: exam?.name || session.assessmentName,
    userName: user?.name || user?.fullName || composedUserName || session.userName,
    userEmail: user?.email || session.userEmail,
  }
}

function matchesSearch(session, searchQuery) {
  const query = searchQuery.trim().toLowerCase()
  if (!query) return true

  return (
    String(session.userName ?? '').toLowerCase().includes(query) ||
    String(session.userEmail ?? '').toLowerCase().includes(query) ||
    String(session.assessmentName ?? '').toLowerCase().includes(query) ||
    String(session.id ?? '').toLowerCase().includes(query)
  )
}

export function useSessionSanctions() {
  const [sessions, setSessions] = useState([])
  const [exams, setExams] = useState([])
  const [users, setUsers] = useState([])
  const [selectedSessionId, setSelectedSessionId] = useState('')
  const [session, setSession] = useState(null)
  const [sanctions, setSanctions] = useState([])
  const [isLoadingSessions, setIsLoadingSessions] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [examFilter, setExamFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const fetchSessions = useCallback(async () => {
    setIsLoadingSessions(true)
    setError('')

    try {
      const [examsResult, usersResult, sessionsResult] = await Promise.allSettled([
        listExams(),
        listUsers(),
        listExamSessions({
          status: mapUiStatusToApiStatus(statusFilter),
          examId: examFilter !== 'all' ? examFilter : undefined,
          perPage: 50,
        }),
      ])

      const nextExams = examsResult.status === 'fulfilled' ? examsResult.value : []
      const nextUsers = usersResult.status === 'fulfilled' ? usersResult.value : []
      setExams(nextExams)
      setUsers(nextUsers)

      if (sessionsResult.status !== 'fulfilled') {
        throw sessionsResult.reason
      }

      const items =
        statusFilter === 'suspended'
          ? sessionsResult.value.items.filter((item) => item.status === 'suspended')
          : sessionsResult.value.items

      setSessions(items.map((item) => enrichSession(item, nextExams, nextUsers)))
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل قائمة الجلسات.'))
      setSessions([])
    } finally {
      setIsLoadingSessions(false)
    }
  }, [examFilter, statusFilter])

  useEffect(() => {
    fetchSessions()
  }, [fetchSessions])

  const examFilterOptions = useMemo(
    () => [
      { value: 'all', label: 'كل الاختبارات' },
      ...exams.map((exam) => ({ value: exam.id, label: exam.name })),
    ],
    [exams],
  )

  const visibleSessions = useMemo(
    () => sessions.filter((item) => matchesSearch(item, searchQuery)),
    [searchQuery, sessions],
  )

  const loadSanctions = useCallback(
    async (sessionId, sessionLike) => {
      const id = String(sessionId || '').trim()
      if (!id) {
        setSession(null)
        setSanctions([])
        return []
      }

      setIsLoading(true)
      setError('')
      setSuccessMessage('')

      try {
        const selected =
          sessionLike ||
          sessions.find((item) => item.id === id) ||
          { id, userName: 'مرشح', assessmentName: '—' }

        const user = users.find((item) => item.id === selected.userId)
        const candidateName = user?.name || selected.userName
        const items = await listSessionSanctions(id, {
          sessionId: id,
          candidateId: selected.userId,
          candidateName,
        })

        const enrichedSession = {
          ...selected,
          userName: candidateName,
        }

        setSession(enrichedSession)
        setSanctions(items)
        setSuccessMessage(
          items.length
            ? `تم جلب ${items.length} عقوبة لهذه الجلسة.`
            : 'الجلسة موجودة، ولا توجد عقوبات مطبّقة عليها.',
        )
        return items
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, 'تعذر جلب عقوبات هذه الجلسة.')
        setError(message)
        setSession(null)
        setSanctions([])
        throw new Error(message)
      } finally {
        setIsLoading(false)
      }
    },
    [sessions, users],
  )

  const selectSession = useCallback(
    async (sessionId) => {
      setSelectedSessionId(sessionId)
      setSuccessMessage('')

      if (!sessionId) {
        setSession(null)
        setSanctions([])
        setError('')
        return []
      }

      const selected = sessions.find((item) => item.id === sessionId)
      return loadSanctions(sessionId, selected)
    },
    [loadSanctions, sessions],
  )

  const handleExamFilterChange = useCallback((value) => {
    setExamFilter(value)
    setSelectedSessionId('')
    setSession(null)
    setSanctions([])
    setSuccessMessage('')
  }, [])

  const handleStatusFilterChange = useCallback((value) => {
    setStatusFilter(value)
    setSelectedSessionId('')
    setSession(null)
    setSanctions([])
    setSuccessMessage('')
  }, [])

  const voidSanction = useCallback(async (sanctionId, reason) => {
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
  }, [])

  return {
    sessions: visibleSessions,
    examFilterOptions,
    selectedSessionId,
    session,
    sanctions,
    isLoadingSessions,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    searchQuery,
    setSearchQuery,
    examFilter,
    setExamFilter: handleExamFilterChange,
    statusFilter,
    setStatusFilter: handleStatusFilterChange,
    selectSession,
    voidSanction,
  }
}
