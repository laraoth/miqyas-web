import { cn } from '@/common/utils/cn.js'
import { formatScore } from '../constants/manualGradingData.js'

const COLUMNS = [
  { key: 'candidate', label: 'المرشح' },
  { key: 'exam', label: 'الاختبار' },
  { key: 'score', label: 'الدرجة', className: 'text-center' },
  { key: 'evaluator', label: 'المقيّم' },
  { key: 'gradedAt', label: 'تاريخ التصحيح' },
]

export default function CompletedEvaluationsTable({
  evaluations,
  onViewDetails,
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
        <table className="w-full min-w-[800px] border-collapse">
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
                    لا توجد تقييمات مكتملة مطابقة للبحث أو الفلاتر الحالية.
                  </p>
                </td>
              </tr>
            ) : (
              evaluations.map((evaluation) => (
                <tr
                  key={evaluation.id}
                  className="cursor-pointer border-t border-[#E2E8F0] transition-colors hover:bg-[#F8FAFC]"
                  onClick={() => onViewDetails?.(evaluation)}
                >
                  <td className="px-3 py-2">
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation()
                        onViewDetails?.(evaluation)
                      }}
                      className="text-start text-[13px] font-bold leading-5 text-[#0A192F] transition-colors hover:text-[#14B8A6]"
                    >
                      {evaluation.candidateName}
                    </button>
                  </td>
                  <td className="px-3 py-2 text-start text-[12px] leading-4 text-[#334155]">
                    {evaluation.examName}
                  </td>
                  <td className="px-3 py-2 text-center">
                    <span className="inline-flex min-w-4 items-center justify-center rounded-full border border-[#D1FAE5] bg-[#F0FDFA] px-2 py-0.5 text-[12px] font-bold leading-4 text-[#047857]">
                      {formatScore(evaluation.score, evaluation.maxScore)}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-start text-[12px] leading-4 text-[#64748B]">
                    {evaluation.evaluatorName}
                  </td>
                  <td className="px-3 py-2 text-start text-[11px] leading-4 text-[#64748B]">
                    {evaluation.gradedAt}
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
