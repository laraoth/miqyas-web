import { cn } from '@/common/utils/cn.js'
import { EditIcon, TrashIcon } from '../icons.jsx'

const COLUMNS = [
  { key: 'step', label: 'الخطوة', className: 'text-center' },
  { key: 'condition', label: 'نوع الشرط' },
  { key: 'score', label: 'الدرجة المطلوبة', className: 'text-center' },
  { key: 'prerequisite', label: 'امتحان سابق' },
  { key: 'operator', label: 'العامل المنطقي', className: 'text-center' },
  { key: 'override', label: 'تجاوز يدوي', className: 'text-center' },
  { key: 'actions', label: 'الإجراءات', className: 'text-center' },
]

export default function ExamEligibilityTable({
  chains,
  isSubmitting = false,
  onEdit,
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
        <table className="w-full min-w-[820px] border-collapse">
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
            {chains.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-sm text-[#94A3B8]">
                  لا توجد شروط أهلية لهذا الامتحان حالياً.
                </td>
              </tr>
            ) : (
              chains.map((chain) => (
                <tr key={chain.id} className="border-t border-[#E2E8F0]">
                  <td className="px-3 py-2 text-center text-[13px] font-bold text-[#0A192F]">
                    {chain.stepNumber}
                  </td>
                  <td className="px-3 py-2 text-[12px] font-medium text-[#334155]">
                    {chain.conditionTypeLabel}
                  </td>
                  <td className="px-3 py-2 text-center text-[12px] font-medium text-[#0A192F]">
                    {chain.minScoreRequired == null ? '—' : `${chain.minScoreRequired}%`}
                  </td>
                  <td className="px-3 py-2 text-[12px] text-[#64748B]">
                    {chain.prerequisiteExamName || '—'}
                  </td>
                  <td className="px-3 py-2 text-center text-[12px] font-medium text-[#0A192F]">
                    {chain.logicalOperator}
                  </td>
                  <td className="px-3 py-2 text-center text-[12px] text-[#64748B]">
                    {chain.overrideAvailable ? 'متاح' : 'غير متاح'}
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        type="button"
                        disabled={isSubmitting}
                        onClick={() => onEdit?.(chain)}
                        className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-[#334155] transition-colors hover:bg-[#F8FAFC] disabled:opacity-50"
                      >
                        <EditIcon className="size-3" />
                        تعديل
                      </button>
                      <button
                        type="button"
                        disabled={isSubmitting}
                        onClick={() => onDelete?.(chain)}
                        className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-[#EF4444] transition-colors hover:bg-[#FFF1F2] disabled:opacity-50"
                      >
                        <TrashIcon className="size-3" />
                        حذف
                      </button>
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
