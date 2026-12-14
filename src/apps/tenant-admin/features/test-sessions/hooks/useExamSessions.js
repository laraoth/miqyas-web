import { useCallback, useEffect, useMemo, useState } from 'react'
import { listExams } from '../../exams/services/examService.js'
import { listUsers } from '../../users/services/userService.js'
import {
  getApiErrorMessage,
  mapExamSessionAdminFromApi,
  mapUiStatusToApiStatuses,
} from '../mappers/examSessionAdminMapper.js'
import {
  getExamSessionAdmin,
  listExamSessions,
  listProctorEvents,
  resumeExamSession as resumeExamSessionRequest,
  suspendExamSession as suspendExamSessionRequest,
  terminateExamSession as terminateExamSessionRequest,
} from '../services/examSessionAdminService.js'

const PAGE_SIZE = 50
const LIVE_SESSION_IDS_KEY = 'eae.liveExamSessionIds'

function readCachedLiveSessionIds() {
  try {
    const raw = JSON.parse(localStorage.getItem(LIVE_SESSION_IDS_KEY) || '[]')
    return Array.isArray(raw) ? raw.filter(Boolean) : []
  } catch {
    return []
  }
}

function writeCachedLiveSessionIds(ids) {
  const unique = [...new Set(ids)].slice(-40)
  localStorage.setItem(LIVE_SESSION_IDS_KEY, JSON.stringify(unique))
}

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

function computeStats(sessions) {
  const total = sessions.length
  const active = sessions.filter((item) => item.status === 'active' || item.status === 'suspended')
    .length
  const completed = sessions.filter((item) => item.status === 'completed').length
  const terminated = sessions.filter((item) => item.status === 'terminated').length

  return [
    {
      key: 'total',
      label: 'إجمالي الجلسات',
      value: String(total),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'total',
    },
    {
      key: 'active',
      label: 'الجلسات النشطة',
      value: String(active),
      iconBg: 'bg-[#ECFDF5]',
      iconColor: 'text-[#059669]',
      icon: 'active',
    },
    {
      key: 'completed',
      label: 'الجلسات المكتملة',
      value: String(completed),
      iconBg: 'bg-[#FAF5FF]',
      iconColor: 'text-[#9333EA]',
      icon: 'completed',
    },
    {
      key: 'terminated',
      label: 'الجلسات المنتهية',
      value: String(terminated),
      iconBg: 'bg-[#FFF1F2]',
      iconColor: 'text-[#BE123C]',
      icon: 'terminated',
    },
  ]
}

export function useExamSessions({ defaultStatus = 'all' } = {}) {
  const [sessions, setSessions] = useState([])
  const [meta, setMeta] = useState({ page: 1, perPage: PAGE_SIZE, total: 0, lastPage: 1 })
  const [exams, setExams] = useState([])
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState(defaultStatus)
  const [examFilter, setExamFilter] = useState('all')
  const [page, setPage] = useState(1)

  const resolveContext = useCallback(
    (sessionLike, events = []) => {
      const examId = sessionLike?.assessmentId ?? sessionLike?.examId ?? sessionLike?.exam_id
      const userId = sessionLike?.userId ?? sessionLike?.candidateId ?? sessionLike?.candidate_id
      return {
        events,
        exam: exams.find((exam) => exam.id === examId) ?? null,
        user: users.find((user) => user.id === userId) ?? null,
      }
    },
    [exams, users],
  )

  const loadSessionBundle = useCallback(
    async (sessionId) => {
      const [sessionResult, eventsResult] = await Promise.allSettled([
        getExamSessionAdmin(sessionId),
        listProctorEvents(sessionId),
      ])

      if (sessionResult.status !== 'fulfilled' || !sessionResult.value) {
        throw sessionResult.reason ?? new Error('تعذر جلب الجلسة.')
      }

      const events =
        eventsResult.status === 'fulfilled' && Array.isArray(eventsResult.value)
          ? eventsResult.value
          : []

      const base = sessionResult.value
      const context = resolveContext(base, events)
      if (base.raw) {
        return mapExamSessionAdminFromApi(base.raw, context)
      }

      return enrichSession(
        {
          ...base,
          eventCount: events.length,
          violationCount: events.filter((event) => event.severity === 'high').length,
        },
        exams,
        users,
      )
    },
    [exams, resolveContext, users],
  )

  const fetchSessions = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const examId = examFilter !== 'all' ? examFilter : undefined
      const apiStatuses = mapUiStatusToApiStatuses(statusFilter)
      const results = await Promise.allSettled(
        apiStatuses.map((status) =>
          listExamSessions({
            status,
            examId,
            page,
            perPage: PAGE_SIZE,
          }),
        ),
      )

      const fulfilled = results.filter((result) => result.status === 'fulfilled')
      if (fulfilled.length === 0) {
        throw results[0]?.reason ?? new Error('تعذر تحميل جلسات الاختبار.')
      }

      const seen = new Set()
      const items = []
      let total = 0
      let lastPage = 1
      let perPage = PAGE_SIZE

      fulfilled.forEach((result) => {
        const payload = result.value
        total += Number(payload.meta?.total ?? payload.items.length)
        lastPage = Math.max(lastPage, Number(payload.meta?.lastPage ?? 1))
        perPage = payload.meta?.perPage || perPage
        payload.items.forEach((item) => {
          if (!item?.id || seen.has(item.id)) return
          seen.add(item.id)
          items.push(item)
        })
      })

      const nextItems =
        statusFilter === 'suspended'
          ? items.filter((item) => item.status === 'suspended')
          : items

      if (statusFilter === 'live') {
        const listedIds = new Set(nextItems.map((item) => item.id))
        const cachedIds = readCachedLiveSessionIds()
        const missingIds = cachedIds.filter((id) => !listedIds.has(id))

        if (missingIds.length > 0) {
          const extras = await Promise.allSettled(
            missingIds.map((id) => getExamSessionAdmin(id)),
          )
          extras.forEach((result) => {
            const session = result.status === 'fulfilled' ? result.value : null
            if (!session?.id) return
            if (session.status !== 'active' && session.status !== 'suspended') return
            if (listedIds.has(session.id)) return
            listedIds.add(session.id)
            nextItems.push(session)
          })
        }

        writeCachedLiveSessionIds([
          ...cachedIds,
          ...nextItems.map((item) => item.id),
        ])
      }

      nextItems.sort((left, right) => {
        if (left.status === right.status) return 0
        if (left.status === 'suspended') return -1
        if (right.status === 'suspended') return 1
        return 0
      })

      setSessions(nextItems)
      setMeta({
        page,
        perPage,
        total: statusFilter === 'live' ? nextItems.length : total,
        lastPage,
      })
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'تعذر تحميل جلسات الاختبار.'))
      setSessions([])
      setMeta({ page: 1, perPage: PAGE_SIZE, total: 0, lastPage: 1 })
    } finally {
      setIsLoading(false)
    }
  }, [examFilter, page, statusFilter])

  const loadLookups = useCallback(async () => {
    const [examsResult, usersResult] = await Promise.allSettled([listExams(), listUsers()])
    setExams(examsResult.status === 'fulfilled' ? examsResult.value : [])
    setUsers(usersResult.status === 'fulfilled' ? usersResult.value : [])
  }, [])

  useEffect(() => {
    loadLookups()
  }, [loadLookups])

  useEffect(() => {
    fetchSessions()
  }, [fetchSessions])

  const enrichedSessions = useMemo(
    () => sessions.map((session) => enrichSession(session, exams, users)),
    [exams, sessions, users],
  )

  const visibleSessions = useMemo(
    () => enrichedSessions.filter((session) => matchesSearch(session, searchQuery)),
    [enrichedSessions, searchQuery],
  )

  const stats = useMemo(() => computeStats(enrichedSessions), [enrichedSessions])

  const examFilterOptions = useMemo(
    () => [
      { value: 'all', label: 'كل الاختبارات' },
      ...exams.map((exam) => ({ value: exam.id, label: exam.name })),
    ],
    [exams],
  )

  const handleStatusFilterChange = useCallback((value) => {
    setStatusFilter(value)
    setPage(1)
  }, [])

  const handleExamFilterChange = useCallback((value) => {
    setExamFilter(value)
    setPage(1)
  }, [])

  const handlePageChange = useCallback((nextPage) => {
    setPage(nextPage)
  }, [])

  const runSessionAction = useCallback(
    async (request, sessionId, successMessageText, fallbackError) => {
      setIsSubmitting(true)
      setError('')
      setSuccessMessage('')

      try {
        await request(sessionId)
        await fetchSessions()
        setSuccessMessage(successMessageText)
        return true
      } catch (requestError) {
        const message = getApiErrorMessage(requestError, fallbackError)
        setError(message)
        throw new Error(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [fetchSessions],
  )

  const upsertSession = useCallback(async (sessionId) => {
    try {
      const session = await getExamSessionAdmin(sessionId)
      if (!session?.id) return

      setSessions((current) => {
        const without = current.filter((item) => item.id !== session.id)
        return [session, ...without]
      })
      if (statusFilter === 'live') {
        writeCachedLiveSessionIds([...readCachedLiveSessionIds(), session.id])
      }
    } catch {
      // Keep the current list if the session cannot be reloaded.
    }
  }, [statusFilter])

  const terminateSession = useCallback(
    (sessionId) =>
      runSessionAction(
        terminateExamSessionRequest,
        sessionId,
        'تم إنهاء الجلسة.',
        'تعذر إنهاء الجلسة.',
      ),
    [runSessionAction],
  )

  const suspendSession = useCallback(
    async (sessionId) => {
      const ok = await runSessionAction(
        suspendExamSessionRequest,
        sessionId,
        'تم تعليق الجلسة.',
        'تعذر تعليق الجلسة.',
      )
      if (ok && statusFilter === 'live') {
        await upsertSession(sessionId)
      }
      return ok
    },
    [runSessionAction, statusFilter, upsertSession],
  )

  const resumeSession = useCallback(
    (sessionId) =>
      runSessionAction(
        resumeExamSessionRequest,
        sessionId,
        'تم استئناف الجلسة.',
        'تعذر استئناف الجلسة.',
      ),
    [runSessionAction],
  )

  return {
    sessions: visibleSessions,
    stats,
    examFilterOptions,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter: handleStatusFilterChange,
    examFilter,
    setExamFilter: handleExamFilterChange,
    page,
    lastPage: meta.lastPage || 1,
    total: meta.total ?? visibleSessions.length,
    pageSize: meta.perPage || PAGE_SIZE,
    setPage: handlePageChange,
    terminateSession,
    suspendSession,
    resumeSession,
    loadSessionBundle,
    refetch: fetchSessions,
  }
}
