import { cn } from '@/common/utils/cn.js'
import CompetencyActionsMenu from './CompetencyActionsMenu.jsx'
import CompetencyStatusBadge from './CompetencyStatusBadge.jsx'

const COLUMNS = [
  { key: 'name', label: 'اسم الكفاءة' },
  { key: 'description', label: 'الوصف' },
  { key: 'questions', label: 'عدد الأسئلة المرتبطة', className: 'text-center' },
  { key: 'exams', label: 'عدد الاختبارات المرتبطة', className: 'text-center' },
  { key: 'status', label: 'الحالة' },
  { key: 'actions', label: 'الإجراءات', className: 'text-center' },
]

export default function CompetenciesTable({
  competencies,
  isSubmitting = false,
  onViewDetails,
  onMove,
  onDelete,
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
        <table className="w-full min-w-[880px] border-collapse">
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
            {competencies.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center">
                  <p className="text-[13px] leading-5 text-[#94A3B8]">
                    لا توجد كفاءات مطابقة للبحث أو الفلاتر الحالية.
                  </p>
                </td>
              </tr>
            ) : (
              competencies.map((competency) => (
                <tr key={competency.id} className="border-t border-[#E2E8F0]">
                  <td className="px-3 py-2">
                    <button
                      type="button"
                      onClick={() => onViewDetails?.(competency)}
                      className="flex items-center text-start transition-colors hover:text-[#14B8A6]"
                      style={{ paddingInlineStart: `${competency.depth * 16}px` }}
                    >
                      <span className="text-[13px] font-bold leading-5 text-[#0A192F]">
                        {competency.name}
                      </span>
                    </button>
                  </td>
                  <td className="max-w-[280px] px-3 py-2">
                    <p className="line-clamp-2 text-[11px] leading-4 text-[#64748B]">
                      {competency.description || '—'}
                    </p>
                  </td>
                  <td className="px-3 py-2 text-center">
                    <span className="inline-flex min-w-4 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 text-[11px] font-medium leading-4 text-[#0A192F]">
                      {competency.questionCount}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-center">
                    <span className="inline-flex min-w-4 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 text-[11px] font-medium leading-4 text-[#0A192F]">
                      {competency.examCount}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <CompetencyStatusBadge status={competency.status} />
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex justify-center">
                      <CompetencyActionsMenu
                        competency={competency}
                        disabled={isSubmitting}
                        onViewDetails={onViewDetails}
                        onMove={onMove}
                        onDelete={onDelete}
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
