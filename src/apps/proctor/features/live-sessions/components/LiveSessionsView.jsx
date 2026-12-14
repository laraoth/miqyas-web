import { useMemo, useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { useExamSessions } from '@/apps/tenant-admin/features/test-sessions/hooks/useExamSessions.js'
import ProctorEventsDrawer from '@/apps/tenant-admin/features/test-sessions/components/ProctorEventsDrawer.jsx'
import SessionDetailsDrawer from '@/apps/tenant-admin/features/test-sessions/components/SessionDetailsDrawer.jsx'
import SessionSanctionsDrawer from '@/apps/tenant-admin/features/test-sessions/components/SessionSanctionsDrawer.jsx'
import TestSessionsFilters from '@/apps/tenant-admin/features/test-sessions/components/TestSessionsFilters.jsx'
import TestSessionsPageHeader from '@/apps/tenant-admin/features/test-sessions/components/TestSessionsPageHeader.jsx'
import TestSessionsPagination from '@/apps/tenant-admin/features/test-sessions/components/TestSessionsPagination.jsx'
import TestSessionsStats from '@/apps/tenant-admin/features/test-sessions/components/TestSessionsStats.jsx'
import TestSessionsTable from '@/apps/tenant-admin/features/test-sessions/components/TestSessionsTable.jsx'
import TerminateSessionConfirmModal from '@/apps/tenant-admin/features/test-sessions/components/modals/TerminateSessionConfirmModal.jsx'
import {
  ResumeSessionConfirmModal,
  SuspendSessionConfirmModal,
} from '@/apps/tenant-admin/features/test-sessions/components/modals/SessionLifecycleConfirmModals.jsx'

function buildLiveStats(sessions) {
  const total = sessions.length
  const active = sessions.filter((item) => item.status === 'active').length
  const suspended = sessions.filter((item) => item.status === 'suspended').length
  const withEvents = sessions.filter((item) => Number(item.eventCount) > 0).length

  return [
    {
      key: 'total',
      label: 'جلسات جارية',
      value: String(total),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'total',
    },
    {
      key: 'active',
      label: 'نشطة الآن',
      value: String(active),
      iconBg: 'bg-[#ECFDF5]',
      iconColor: 'text-[#059669]',
      icon: 'active',
    },
    {
      key: 'suspended',
      label: 'معلّقة',
      value: String(suspended),
      iconBg: 'bg-[#FFFBEB]',
      iconColor: 'text-[#D97706]',
      icon: 'completed',
    },
    {
      key: 'events',
      label: 'فيها أحداث مراقبة',
      value: String(withEvents),
      iconBg: 'bg-[#FFF1F2]',
      iconColor: 'text-[#BE123C]',
      icon: 'terminated',
    },
  ]
}

export default function LiveSessionsView({ className }) {
  const {
    sessions,
    examFilterOptions,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    searchQuery,
    setSearchQuery,
    examFilter,
    setExamFilter,
    page,
    lastPage,
    total,
    pageSize,
    setPage,
    terminateSession,
    suspendSession,
    resumeSession,
    loadSessionBundle,
    refetch,
  } = useExamSessions({ defaultStatus: 'live' })

  const stats = useMemo(() => buildLiveStats(sessions), [sessions])
  const [detailsSession, setDetailsSession] = useState(null)
  const [eventsSession, setEventsSession] = useState(null)
  const [sanctionsSession, setSanctionsSession] = useState(null)
  const [terminatingSession, setTerminatingSession] = useState(null)
  const [suspendingSession, setSuspendingSession] = useState(null)
  const [resumingSession, setResumingSession] = useState(null)

  const updateOpenSessionStatus = (sessionId, status) => {
    setDetailsSession((current) =>
      current?.id === sessionId ? { ...current, status } : current,
    )
    setEventsSession((current) =>
      current?.id === sessionId ? { ...current, status } : current,
    )
  }

  const handleViewDetails = async (session) => {
    setDetailsSession(session)
    try {
      const detailed = await loadSessionBundle(session.id)
      setDetailsSession(detailed)
    } catch {
      // Keep the list-row data if detail refresh fails.
    }
  }

  const handleTerminateSession = async (session) => {
    try {
      await terminateSession(session.id)
      setTerminatingSession(null)
      updateOpenSessionStatus(session.id, 'terminated')
    } catch {
      // Hook surfaces error.
    }
  }

  const handleSuspendSession = async (session) => {
    try {
      await suspendSession(session.id)
      setSuspendingSession(null)
      updateOpenSessionStatus(session.id, 'suspended')
    } catch {
      // Hook surfaces error.
    }
  }

  const handleResumeSession = async (session) => {
    try {
      await resumeSession(session.id)
      setResumingSession(null)
      updateOpenSessionStatus(session.id, 'active')
    } catch {
      // Hook surfaces error.
    }
  }

  return (
    <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <TestSessionsPageHeader
        title="الجلسات الجارية"
        description="الجلسات النشطة والمعلّقة: التفاصيل، أحداث المراقبة، التعليق، الاستئناف، والإنهاء."
        onRefresh={refetch}
        isRefreshing={isLoading || isSubmitting}
      />

      {error ? (
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
          {error}
        </div>
      ) : null}

      {successMessage ? (
        <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-2 text-sm text-[#15803D]">
          {successMessage}
        </div>
      ) : null}

      <TestSessionsStats stats={stats} />

      <TestSessionsFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        examFilter={examFilter}
        onExamFilterChange={setExamFilter}
        examOptions={examFilterOptions}
        showStatusFilter={false}
      />

      <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
        {isLoading ? (
          <p className="px-3 py-6 text-center text-sm text-[#64748B]">جاري تحميل الجلسات الجارية...</p>
        ) : sessions.length === 0 ? (
          <p className="px-3 py-6 text-center text-sm text-[#64748B]">
            لا توجد جلسات جارية حالياً. تظهر هنا بعد أن يبدأ مرشح امتحاناً منشوراً.
          </p>
        ) : (
          <>
            <TestSessionsTable
              sessions={sessions}
              onViewDetails={handleViewDetails}
              onViewEvents={setEventsSession}
              onViewSanctions={setSanctionsSession}
              onSuspend={setSuspendingSession}
              onResume={setResumingSession}
              onTerminate={setTerminatingSession}
              className="rounded-none border-0 shadow-none"
            />
            <TestSessionsPagination
              currentPage={page}
              totalPages={lastPage}
              total={total}
              pageSize={pageSize}
              onPageChange={setPage}
            />
          </>
        )}
      </div>

      <SessionDetailsDrawer
        isOpen={Boolean(detailsSession)}
        onClose={() => setDetailsSession(null)}
        session={detailsSession}
        onViewEvents={(session) => {
          setEventsSession(session)
        }}
        onViewSanctions={setSanctionsSession}
      />

      <ProctorEventsDrawer
        isOpen={Boolean(eventsSession)}
        onClose={() => setEventsSession(null)}
        session={eventsSession}
        canIngest={eventsSession?.status === 'active'}
      />

      <SessionSanctionsDrawer
        isOpen={Boolean(sanctionsSession)}
        onClose={() => setSanctionsSession(null)}
        session={sanctionsSession}
      />

      <TerminateSessionConfirmModal
        isOpen={Boolean(terminatingSession)}
        onClose={() => setTerminatingSession(null)}
        session={terminatingSession}
        onConfirm={handleTerminateSession}
        isSubmitting={isSubmitting}
      />

      <SuspendSessionConfirmModal
        isOpen={Boolean(suspendingSession)}
        onClose={() => setSuspendingSession(null)}
        session={suspendingSession}
        onConfirm={handleSuspendSession}
        isSubmitting={isSubmitting}
      />

      <ResumeSessionConfirmModal
        isOpen={Boolean(resumingSession)}
        onClose={() => setResumingSession(null)}
        session={resumingSession}
        onConfirm={handleResumeSession}
        isSubmitting={isSubmitting}
      />
    </div>
  )
}
