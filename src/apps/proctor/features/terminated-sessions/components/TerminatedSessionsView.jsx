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

function buildTerminatedStats(sessions) {
  const total = sessions.length
  const withEvents = sessions.filter((item) => Number(item.eventCount) > 0).length
  const withViolations = sessions.filter((item) => Number(item.violationCount) > 0).length
  const withEndTime = sessions.filter((item) => item.endedAt && item.endedAt !== '—').length

  return [
    {
      key: 'total',
      label: 'جلسات منتهية',
      value: String(total),
      iconBg: 'bg-[#FFF1F2]',
      iconColor: 'text-[#BE123C]',
      icon: 'terminated',
    },
    {
      key: 'ended',
      label: 'لها وقت إنهاء',
      value: String(withEndTime),
      iconBg: 'bg-[#FAF5FF]',
      iconColor: 'text-[#9333EA]',
      icon: 'completed',
    },
    {
      key: 'events',
      label: 'فيها أحداث مراقبة',
      value: String(withEvents),
      iconBg: 'bg-[#EFF6FF]',
      iconColor: 'text-[#2563EB]',
      icon: 'total',
    },
    {
      key: 'violations',
      label: 'فيها مخالفات',
      value: String(withViolations),
      iconBg: 'bg-[#FFFBEB]',
      iconColor: 'text-[#D97706]',
      icon: 'active',
    },
  ]
}

export default function TerminatedSessionsView({ className }) {
  const {
    sessions,
    examFilterOptions,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    examFilter,
    setExamFilter,
    page,
    lastPage,
    total,
    pageSize,
    setPage,
    loadSessionBundle,
    refetch,
    isSubmitting,
  } = useExamSessions({ defaultStatus: 'terminated' })

  const stats = useMemo(() => buildTerminatedStats(sessions), [sessions])
  const [detailsSession, setDetailsSession] = useState(null)
  const [eventsSession, setEventsSession] = useState(null)
  const [sanctionsSession, setSanctionsSession] = useState(null)

  const handleViewDetails = async (session) => {
    setDetailsSession(session)
    try {
      const detailed = await loadSessionBundle(session.id)
      setDetailsSession(detailed)
    } catch {
      // Keep the list-row data if detail refresh fails.
    }
  }

  return (
    <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <TestSessionsPageHeader
        title="الجلسات المنتهية"
        description="أرشيف الجلسات التي أُنهيت من المراقبة. يمكن مراجعة التفاصيل وأحداث المراقبة دون تعديل الحالة."
        onRefresh={refetch}
        isRefreshing={isLoading || isSubmitting}
      />

      {error ? (
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
          {error}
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
          <p className="px-3 py-6 text-center text-sm text-[#64748B]">جاري تحميل الجلسات المنتهية...</p>
        ) : sessions.length === 0 ? (
          <p className="px-3 py-6 text-center text-sm text-[#64748B]">
            لا توجد جلسات منتهية. بعد إنهاء جلسة من المراقبة تظهر هنا.
          </p>
        ) : (
          <>
            <TestSessionsTable
              sessions={sessions}
              onViewDetails={handleViewDetails}
              onViewEvents={setEventsSession}
              onViewSanctions={setSanctionsSession}
              readOnly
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
      />

      <SessionSanctionsDrawer
        isOpen={Boolean(sanctionsSession)}
        onClose={() => setSanctionsSession(null)}
        session={sanctionsSession}
      />
    </div>
  )
}
