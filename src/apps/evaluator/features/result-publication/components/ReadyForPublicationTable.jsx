import { cn } from '@/common/utils/cn.js'
import { formatScore } from '../constants/resultPublicationData.js'
import PublicationStatusBadge from './PublicationStatusBadge.jsx'
import ReadyResultsActionsMenu from './ReadyResultsActionsMenu.jsx'
import WorkflowStatusBadge from './WorkflowStatusBadge.jsx'

const COLUMNS = [
  { key: 'candidate', label: 'المرشح' },
  { key: 'exam', label: 'الاختبار' },
  { key: 'score', label: 'الدرجة النهائية', className: 'text-center' },
  { key: 'workflow', label: 'حالة Workflow' },
  { key: 'publication', label: 'حالة النشر' },
  { key: 'actions', label: 'الإجراءات', className: 'text-center' },
]

export default function ReadyForPublicationTable({
  sessions,
  onViewDetails,
  onPublish,
  emptyMessage = 'لا توجد جلسات مطابقة للبحث أو الفلاتر الحالية.',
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
        <table className="w-full min-w-[960px] border-collapse">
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
            {sessions.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center">
                  <p className="text-[13px] leading-5 text-[#94A3B8]">
                    {emptyMessage}
                  </p>
                </td>
              </tr>
            ) : (
              sessions.map((session) => (
                <tr key={session.id} className="border-t border-[#E2E8F0]">
                  <td className="px-3 py-2">
                    <button
                      type="button"
                      onClick={() => onViewDetails?.(session)}
                      className="text-start text-[13px] font-bold leading-5 text-[#0A192F] transition-colors hover:text-[#14B8A6]"
                    >
                      {session.candidateName}
                    </button>
                    <p className="text-[10px] leading-4 text-[#94A3B8]">{session.sessionNumber}</p>
                  </td>
                  <td className="px-3 py-2 text-start text-[12px] leading-4 text-[#334155]">
                    {session.examName}
                  </td>
                  <td className="px-3 py-2 text-center">
                    <span
                      className={cn(
                        'inline-flex min-w-4 items-center justify-center rounded-full px-2 py-0.5 text-[12px] font-bold leading-4',
                        session.scoreAfterPenalties !== null
                          ? 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#0A192F]'
                          : 'text-[#94A3B8]',
                      )}
                    >
                      {formatScore(session.scoreAfterPenalties, session.maxScore)}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <WorkflowStatusBadge status={session.workflowStatus} />
                  </td>
                  <td className="px-3 py-2 text-start">
                    <PublicationStatusBadge status={session.publicationStatus} />
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex justify-center">
                      <ReadyResultsActionsMenu
                        session={session}
                        onViewDetails={onViewDetails}
                        onPublish={onPublish}
                      />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
