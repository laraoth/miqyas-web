import { cn } from '@/common/utils/cn.js'
import SanctionStatusBadge from './SanctionStatusBadge.jsx'

const COLUMNS = [
  { key: 'candidate', label: 'المرشح' },
  { key: 'violation', label: 'المخالفة' },
  { key: 'penalty', label: 'العقوبة' },
  { key: 'points', label: 'النقاط' },
  { key: 'appliedAt', label: 'تاريخ التطبيق' },
  { key: 'status', label: 'الحالة' },
  { key: 'actions', label: 'الإجراءات', className: 'text-center' },
]

export default function AppliedSanctionsTable({
  sanctions,
  isLoading = false,
  emptyMessage = 'لا توجد عقوبات مطبّقة لهذه الجلسة.',
  onVoid,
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
            {isLoading ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-sm text-[#64748B]">
                  جاري تحميل العقوبات المطبّقة...
                </td>
              </tr>
            ) : sanctions.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-sm text-[#64748B]">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              sanctions.map((sanction) => (
                <tr key={sanction.id} className="border-t border-[#E2E8F0]">
                  <td className="px-3 py-2">
                    <p className="text-[13px] font-bold leading-5 text-[#0A192F]">
                      {sanction.candidateName}
                    </p>
                    <p className="text-[11px] leading-4 text-[#64748B]" dir="ltr">
                      {sanction.sessionNumber}
                    </p>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <span className="inline-flex rounded-full bg-[#FFF1F2] px-2 py-1 text-[10px] font-medium leading-4 text-[#BE123C]">
                      {sanction.violationLabel}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <span className="text-[11px] leading-4 text-[#475569]">
                      {sanction.penaltyLabel}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <span
                      className={cn(
                        'text-[13px] font-bold leading-5',
                        sanction.points > 0 ? 'text-[#BE123C]' : 'text-[#64748B]',
                      )}
                    >
                      {sanction.points}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-start text-[11px] leading-4 text-[#475569]">
                    {sanction.appliedAt}
                  </td>
                  <td className="px-3 py-2 text-start">
                    <SanctionStatusBadge status={sanction.status} />
                  </td>
                  <td className="px-3 py-2 text-center">
                    {sanction.status === 'voided' ? (
                      <span className="text-[11px] text-[#94A3B8]">ملغاة</span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onVoid?.(sanction)}
                        className="rounded-xl border border-[#FECACA] px-3 py-1 text-[11px] font-semibold text-[#B91C1C] transition-colors hover:bg-[#FEF2F2]"
                      >
                        إلغاء
                      </button>
                    )}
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
