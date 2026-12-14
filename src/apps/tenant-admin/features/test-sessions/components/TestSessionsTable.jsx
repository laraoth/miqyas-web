import { cn } from '@/common/utils/cn.js'
import SessionActionsMenu from './SessionActionsMenu.jsx'
import SessionStatusBadge from './SessionStatusBadge.jsx'

const COLUMNS = [
  { key: 'user', label: 'المستخدم' },
  { key: 'assessment', label: 'الاختبار' },
  { key: 'startedAt', label: 'تاريخ البدء' },
  { key: 'duration', label: 'مدة الجلسة' },
  { key: 'status', label: 'الحالة' },
  { key: 'events', label: 'عدد الأحداث' },
  { key: 'actions', label: 'الإجراءات', className: 'text-center' },
]

export default function TestSessionsTable({
  sessions,
  onViewDetails,
  onViewEvents,
  onViewSanctions,
  onSuspend,
  onResume,
  onTerminate,
  readOnly = false,
  className,
}) {
  return (
    <div
      dir="rtl"
      className={cn(
        'rounded-2xl border border-[#E2E8F0] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] border-collapse">
          <thead>
            <tr className="bg-[#F8FAFC]">
              {COLUMNS.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn(
                    'px-3 py-2 text-start text-[13px] font-semibold leading-5 text-[#334155]',
                    column.className,
                  )}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sessions.map((session) => (
              <tr key={session.id} className="border-t border-[#E2E8F0]">
                <td className="px-3 py-2">
                  <button
                    type="button"
                    onClick={() => onViewDetails?.(session)}
                    className="min-w-0 text-start transition-opacity hover:opacity-80"
                  >
                    <p className="text-[13px] font-bold leading-5 text-[#0A192F]">
                      {session.userName}
                    </p>
                    <p className="text-[10px] leading-4 text-[#94A3B8]" dir="ltr">
                      {session.userEmail}
                    </p>
                  </button>
                </td>
                <td className="max-w-[200px] px-3 py-2">
                  <p className="line-clamp-2 text-[11px] leading-4 text-[#475569]">
                    {session.assessmentName}
                  </p>
                </td>
                <td className="px-3 py-2 text-start">
                  <span className="text-[11px] leading-4 text-[#64748B]">
                    {session.startedAt}
                  </span>
                </td>
                <td className="px-3 py-2 text-start">
                  <span className="text-[11px] font-medium leading-4 text-[#334155]">
                    {session.duration}
                  </span>
                </td>
                <td className="px-3 py-2 text-start">
                  <SessionStatusBadge status={session.status} />
                </td>
                <td className="px-3 py-2 text-start">
                  <span
                    className={cn(
                      'inline-flex min-w-[28px] items-center justify-center rounded-full px-2 py-0.5 text-[11px] font-semibold leading-4',
                      session.violationCount > 0
                        ? 'bg-[#FFF1F2] text-[#BE123C]'
                        : 'bg-[#F1F5F9] text-[#475569]',
                    )}
                  >
                    {session.eventCount}
                  </span>
                </td>
                <td className="px-3 py-2">
                  <SessionActionsMenu
                    session={session}
                    onViewDetails={onViewDetails}
                    onViewEvents={onViewEvents}
                    onViewSanctions={onViewSanctions}
                    onSuspend={onSuspend}
                    onResume={onResume}
                    onTerminate={onTerminate}
                    readOnly={readOnly}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
