import { cn } from '@/common/utils/cn.js'
import EvaluationStatusBadge from './EvaluationStatusBadge.jsx'

const COLUMNS = [
  { key: 'candidate', label: 'المرشح' },
  { key: 'exam', label: 'الاختبار' },
  { key: 'question', label: 'السؤال' },
  { key: 'max', label: 'الدرجة القصوى', className: 'text-center' },
  { key: 'submittedAt', label: 'تاريخ الإرسال' },
  { key: 'status', label: 'الحالة' },
  { key: 'actions', label: 'الإجراءات', className: 'text-center' },
]

export default function PendingEvaluationsTable({
  evaluations,
  onGrade,
  emptyMessage = 'لا توجد إجابات مطابقة للبحث أو الفلاتر الحالية.',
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
            {evaluations.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center">
                  <p className="text-[13px] leading-5 text-[#94A3B8]">
                    {emptyMessage}
                  </p>
                </td>
              </tr>
            ) : (
              evaluations.map((evaluation) => (
                <tr key={evaluation.id} className="border-t border-[#E2E8F0]">
                  <td className="px-3 py-2">
                    <span className="text-[13px] font-bold leading-5 text-[#0A192F]">
                      {evaluation.candidateName}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-start text-[12px] leading-4 text-[#334155]">
                    {evaluation.examName}
                  </td>
                  <td className="max-w-[280px] px-3 py-2">
                    <p className="line-clamp-2 text-[12px] leading-4 text-[#64748B]">
                      {evaluation.questionText}
                    </p>
                  </td>
                  <td className="px-3 py-2 text-center text-[12px] font-semibold text-[#0A192F]">
                    {evaluation.maxScore}
                  </td>
                  <td className="px-3 py-2 text-start text-[11px] leading-4 text-[#64748B]">
                    {evaluation.submittedAt}
                  </td>
                  <td className="px-3 py-2 text-start">
                    <EvaluationStatusBadge status={evaluation.status} />
                  </td>
                  <td className="px-3 py-2 text-center">
                    <button
                      type="button"
                      onClick={() => onGrade?.(evaluation)}
                      className={cn(
                        'inline-flex h-4 items-center rounded-lg bg-[#14B8A6] px-2',
                        'text-[12px] font-semibold leading-4 text-white',
                        'shadow-[0px_4px_6px_-1px_rgba(20,184,166,0.2)]',
                        'transition-colors hover:bg-[#0D9488]',
                      )}
                    >
                      تصحيح
                    </button>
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
