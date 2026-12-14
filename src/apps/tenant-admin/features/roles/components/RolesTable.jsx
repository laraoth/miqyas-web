import { cn } from '@/common/utils/cn.js'
import RoleActionsMenu from './RoleActionsMenu.jsx'
import RoleTypeBadge from './RoleTypeBadge.jsx'

const COLUMNS = [
  { key: 'name', label: 'اسم الدور' },
  { key: 'description', label: 'الوصف' },
  { key: 'category', label: 'التصنيف' },
  { key: 'type', label: 'النوع' },
  { key: 'actions', label: 'الإجراءات', className: 'text-center' },
]

export default function RolesTable({
  roles,
  isLoading = false,
  onViewDetails,
  onEditRole,
  onManageUsers,
  onDeleteRole,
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
        <table className="w-full min-w-[760px] border-collapse">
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
                  جاري تحميل الأدوار...
                </td>
              </tr>
            ) : roles.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-sm text-[#64748B]">
                  لا توجد أدوار حالياً.
                </td>
              </tr>
            ) : (
              roles.map((role) => (
                <tr key={role.id} className="border-t border-[#E2E8F0]">
                  <td className="px-3 py-2">
                    <button
                      type="button"
                      onClick={() => onViewDetails?.(role)}
                      className="text-start text-[13px] font-bold leading-5 text-[#0A192F] transition-colors hover:text-[#14B8A6]"
                    >
                      {role.name}
                    </button>
                  </td>
                  <td className="max-w-[240px] px-3 py-2">
                    <p className="line-clamp-2 text-[11px] leading-4 text-[#64748B]">
                      {role.description || '—'}
                    </p>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <span className="text-[12px] font-medium leading-4 text-[#334155]">
                      {role.categoryLabel}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <RoleTypeBadge isSystemRole={role.isSystemRole} />
                  </td>
                  <td className="px-3 py-2">
                    <RoleActionsMenu
                      role={role}
                      onViewDetails={onViewDetails}
                      onEdit={onEditRole}
                      onManageUsers={onManageUsers}
                      onDelete={onDeleteRole}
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
