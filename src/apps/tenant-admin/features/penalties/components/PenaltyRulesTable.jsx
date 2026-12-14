import { cn } from '@/common/utils/cn.js'
import {
  getPenaltyTypeLabel,
  getViolationTypeLabel,
} from '../constants/penaltiesData.js'
import RuleActionsMenu from './RuleActionsMenu.jsx'
import RuleStatusBadge from './RuleStatusBadge.jsx'

const COLUMNS = [
  { key: 'name', label: 'اسم القاعدة' },
  { key: 'violationType', label: 'نوع المخالفة' },
  { key: 'penaltyType', label: 'نوع العقوبة' },
  { key: 'points', label: 'عدد النقاط' },
  { key: 'status', label: 'الحالة' },
  { key: 'actions', label: 'الإجراءات', className: 'text-center' },
]

export default function PenaltyRulesTable({
  rules,
  isLoading = false,
  onViewDetails,
  onEdit,
  onActivate,
  onDeactivate,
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
            {isLoading ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-sm text-[#64748B]">
                  جاري تحميل قواعد العقوبات...
                </td>
              </tr>
            ) : rules.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-sm text-[#64748B]">
                  لا توجد قواعد عقوبات حالياً.
                </td>
              </tr>
            ) : (
              rules.map((rule) => (
                <tr key={rule.id} className="border-t border-[#E2E8F0]">
                  <td className="px-3 py-2">
                    <button
                      type="button"
                      onClick={() => onViewDetails?.(rule)}
                      className="min-w-0 text-start transition-opacity hover:opacity-80"
                    >
                      <p className="text-[13px] font-bold leading-5 text-[#0A192F]">
                        {rule.name}
                      </p>
                    </button>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <span className="inline-flex rounded-full bg-[#FFF1F2] px-2 py-1 text-[10px] font-medium leading-4 text-[#BE123C]">
                      {getViolationTypeLabel(rule.violationType)}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <span className="text-[11px] leading-4 text-[#475569]">
                      {getPenaltyTypeLabel(rule.penaltyType)}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <span
                      className={cn(
                        'text-[13px] font-bold leading-5',
                        rule.points > 0 ? 'text-[#BE123C]' : 'text-[#64748B]',
                      )}
                    >
                      {rule.points}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <RuleStatusBadge status={rule.status} />
                  </td>
                  <td className="px-3 py-2">
                    <RuleActionsMenu
                      rule={rule}
                      onViewDetails={onViewDetails}
                      onEdit={onEdit}
                      onActivate={onActivate}
                      onDeactivate={onDeactivate}
                      onDelete={onDelete}
                    />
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
