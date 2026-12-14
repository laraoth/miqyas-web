import { cn } from '@/common/utils/cn.js'
import GroupActionsMenu from './GroupActionsMenu.jsx'
import GroupStatusBadge from './GroupStatusBadge.jsx'

const COLUMNS = [
  { key: 'name', label: 'اسم المجموعة' },
  { key: 'description', label: 'الوصف' },
  { key: 'members', label: 'عدد الأعضاء', className: 'text-center' },
  { key: 'createdAt', label: 'تاريخ الإنشاء' },
  { key: 'status', label: 'الحالة' },
  { key: 'actions', label: 'الإجراءات', className: 'text-center' },
]

export default function GroupsTable({
  groups,
  isLoading = false,
  onViewDetails,
  onEditGroup,
  onManageMembers,
  onDeleteGroup,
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
            {isLoading ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-sm text-[#64748B]">
                  جاري تحميل المجموعات...
                </td>
              </tr>
            ) : groups.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-sm text-[#64748B]">
                  لا توجد مجموعات حالياً.
                </td>
              </tr>
            ) : (
              groups.map((group) => (
                <tr key={group.id} className="border-t border-[#E2E8F0]">
                  <td className="px-3 py-2">
                    <button
                      type="button"
                      onClick={() => onViewDetails?.(group)}
                      className="text-start text-[13px] font-bold leading-5 text-[#0A192F] transition-colors hover:text-[#14B8A6]"
                    >
                      {group.name}
                    </button>
                    <p className="text-[10px] leading-4 text-[#94A3B8]" dir="ltr">
                      {group.code}
                    </p>
                  </td>
                  <td className="max-w-[240px] px-3 py-2">
                    <p className="line-clamp-2 text-[11px] leading-4 text-[#64748B]">
                      {group.description}
                    </p>
                  </td>
                  <td className="px-3 py-2 text-center">
                    <span className="inline-flex min-w-4 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 text-[11px] font-medium leading-4 text-[#0A192F]">
                      {group.memberCount ?? 0}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <span className="text-[11px] leading-4 text-[#64748B]">{group.createdAt}</span>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <GroupStatusBadge status={group.status} />
                  </td>
                  <td className="px-3 py-2">
                    <GroupActionsMenu
                      group={group}
                      onViewDetails={onViewDetails}
                      onEdit={onEditGroup}
                      onManageMembers={onManageMembers}
                      onDelete={onDeleteGroup}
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
