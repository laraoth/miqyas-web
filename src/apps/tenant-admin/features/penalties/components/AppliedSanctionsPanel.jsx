import { useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { SESSION_STATUS_OPTIONS, getSessionStatusLabel } from '../../test-sessions/constants/testSessionsData.js'
import { useSessionSanctions } from '../hooks/useSessionSanctions.js'
import AppliedSanctionsTable from './AppliedSanctionsTable.jsx'
import { SearchIcon } from './icons.jsx'
import PenaltiesPagination from './PenaltiesPagination.jsx'
import VoidSanctionModal from './modals/VoidSanctionModal.jsx'

const selectClassName = cn(
  'h-9 min-w-[160px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3',
  'text-[13px] leading-5 text-[#475569]',
  'focus:border-[#14B8A6] focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20',
)

export default function AppliedSanctionsPanel() {
  const {
    sessions,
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
    setExamFilter,
    statusFilter,
    setStatusFilter,
    selectSession,
    voidSanction,
  } = useSessionSanctions()

  const [voidingSanction, setVoidingSanction] = useState(null)

  const handleSessionChange = async (event) => {
    try {
      await selectSession(event.target.value)
    } catch {
      // Hook surfaces error.
    }
  }

  const handleVoidSanction = async (_sanction, reason) => {
    await voidSanction(voidingSanction.id, reason)
    setVoidingSanction(null)
  }

  return (
    <>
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

      <div className="flex flex-col gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-3">
        <div className="relative min-w-0">
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="البحث بالمرشح أو الاختبار..."
            className={cn(
              'h-9 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-1 pe-3 ps-8',
              'text-[13px] leading-5 text-[#0A192F] placeholder:text-[#9CA3AF]',
              'focus:border-[#14B8A6] focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/20',
            )}
            dir="rtl"
          />
          <SearchIcon className="pointer-events-none absolute start-2.5 top-1/2 size-3.5 -translate-y-1/2 text-[#94A3B8]" />
        </div>

        <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
          <select
            value={examFilter}
            onChange={(event) => setExamFilter(event.target.value)}
            className={selectClassName}
            dir="rtl"
          >
            {examFilterOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className={selectClassName}
            dir="rtl"
          >
            {SESSION_STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            value={selectedSessionId}
            onChange={handleSessionChange}
            disabled={isLoadingSessions || isLoading}
            className={cn(selectClassName, 'min-w-0 flex-1')}
            dir="rtl"
          >
            <option value="">
              {isLoadingSessions ? 'جاري تحميل الجلسات...' : 'اختر جلسة لعرض عقوباتها'}
            </option>
            {sessions.map((item) => (
              <option key={item.id} value={item.id}>
                {item.userName} — {item.assessmentName} ({getSessionStatusLabel(item.status)})
              </option>
            ))}
          </select>
        </div>
      </div>

      {session ? (
        <p className="text-[13px] leading-5 text-[#475569]">
          جلسة{' '}
          <span className="font-semibold text-[#0A192F]">{session.userName}</span>
          {' — '}
          {session.assessmentName}
        </p>
      ) : null}

      <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
        <AppliedSanctionsTable
          sanctions={sanctions}
          isLoading={isLoading}
          emptyMessage={
            selectedSessionId
              ? 'لا توجد عقوبات مطبّقة لهذه الجلسة.'
              : 'اختر جلسة من القائمة لعرض العقوبات المطبّقة عليها.'
          }
          onVoid={setVoidingSanction}
          className="rounded-none border-0 shadow-none"
        />
        <PenaltiesPagination
          total={sanctions.length}
          pageSize={sanctions.length || 1}
          itemLabel="عقوبة"
        />
      </div>

      <VoidSanctionModal
        isOpen={Boolean(voidingSanction)}
        onClose={() => setVoidingSanction(null)}
        sanction={voidingSanction}
        onConfirm={handleVoidSanction}
        isSubmitting={isSubmitting}
      />
    </>
  )
}
