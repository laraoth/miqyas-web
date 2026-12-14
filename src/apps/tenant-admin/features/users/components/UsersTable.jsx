import { Link } from 'react-router-dom'
import { cn } from '@/common/utils/cn.js'
import UserActionsMenu from './UserActionsMenu.jsx'
import UserAvatar from './UserAvatar.jsx'
import UserStatusBadge from './UserStatusBadge.jsx'

const COLUMNS = [
  { key: 'user', label: 'المستخدم' },
  { key: 'role', label: 'النوع / الدور' },
  { key: 'status', label: 'الحالة' },
  { key: 'lastSeen', label: 'آخر ظهور' },
  { key: 'actions', label: 'الإجراءات', className: 'text-center' },
]

export default function UsersTable({
  users,
  isSubmitting = false,
  onEditUser,
  onDisableUser,
  onResetPassword,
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
        <table className="w-full min-w-[640px] border-collapse">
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
            {users.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-3 py-8 text-center text-sm text-[#64748B]">
                  لا يوجد مستخدمون مطابقون للبحث.
                </td>
              </tr>
            ) : (
              users.map((user, index) => (
                <tr key={user.id} className="border-t border-[#E2E8F0]">
                  <td className="px-3 py-2">
                    <Link
                      to={`/tenant-admin/users/${user.id}`}
                      className="flex items-center justify-start gap-1.5 transition-opacity hover:opacity-80"
                    >
                      <UserAvatar name={user.name} index={index} />
                      <div className="min-w-0 text-start">
                        <p className="text-[13px] font-bold leading-5 text-[#0A192F]">
                          {user.name}
                        </p>
                        <p className="text-[10px] leading-4 text-[#94A3B8]">{user.email}</p>
                      </div>
                    </Link>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <div className="flex flex-col gap-0.5">
                      {(user.role?.length ? user.role : [user.userTypeLabel]).map((line) => (
                        <span
                          key={line}
                          className="text-[11px] leading-4 text-[#475569]"
                        >
                          {line}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <UserStatusBadge status={user.status} />
                  </td>
                  <td className="px-3 py-2 text-start">
                    <span className="whitespace-pre-line text-[11px] leading-4 text-[#64748B]">
                      {user.lastSeen}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <UserActionsMenu
                      user={user}
                      disabled={isSubmitting}
                      onEdit={onEditUser}
                      onDisable={onDisableUser}
                      onResetPassword={onResetPassword}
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
