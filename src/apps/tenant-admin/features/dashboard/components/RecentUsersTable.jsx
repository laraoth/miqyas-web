import { Link } from 'react-router-dom'
import { cn } from '@/common/utils/cn.js'
import DashboardPanel from './DashboardPanel.jsx'

const AVATAR_COLORS = [
  'bg-[#DBEAFE] text-[#2563EB]',
  'bg-[#CCFBF1] text-[#0D9488]',
  'bg-[#F3E8FF] text-[#9333EA]',
  'bg-[#FFEDD5] text-[#EA580C]',
]

function UserAvatar({ name, index }) {
  const initial = name.trim().charAt(0) || 'م'

  return (
    <span
      className={cn(
        'flex size-4 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold',
        AVATAR_COLORS[index % AVATAR_COLORS.length],
      )}
      aria-hidden="true"
    >
      {initial}
    </span>
  )
}

function UserStatusBadge({ status }) {
  if (status === 'active') {
    return (
      <span className="inline-flex rounded-full bg-[#F0FDFA] px-2 py-[7px] text-[10px] font-bold leading-[15px] text-[#16A34A]">
        نشط
      </span>
    )
  }

  return (
    <span className="inline-flex rounded-full bg-[#F9FAFB] px-2 py-[7px] text-[10px] font-bold leading-[15px] text-[#6B7280]">
      غير نشط
    </span>
  )
}

const COLUMNS = [
  { key: 'name', label: 'الاسم', className: 'min-w-[140px]' },
  { key: 'email', label: 'البريد الإلكتروني', className: 'min-w-[160px]' },
  { key: 'role', label: 'الدور', className: 'min-w-[100px]' },
  { key: 'status', label: 'الحالة', className: 'min-w-[90px]' },
]

export default function RecentUsersTable({ users = [], isLoading = false, className }) {
  return (
    <DashboardPanel dir="rtl" className={cn('overflow-hidden', className)}>
      <div className="flex items-center justify-between border-b border-[#E2E8F0] px-3 py-2">
        <h3 className="text-start text-[13px] font-bold leading-5 text-[#0A192F]">
          جدول المستخدمين الأخيرين
        </h3>
        <Link
          to="/tenant-admin/users"
          className="text-[11px] font-semibold leading-4 text-[#14B8A6] transition-colors hover:text-[#0D9488]"
        >
          عرض الكل
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table dir="rtl" className="w-full min-w-[560px] border-collapse">
          <thead>
            <tr className="bg-[#F9FAFB]">
              {COLUMNS.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn(
                    'px-3 py-2 text-start text-[10px] font-semibold uppercase leading-4 text-[#64748B]',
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
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-[12px] text-[#64748B]">
                  جاري تحميل المستخدمين...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-[12px] text-[#94A3B8]">
                  لا يوجد مستخدمون حتى الآن.
                </td>
              </tr>
            ) : (
              users.map((user, index) => (
                <tr key={user.id} className="border-t border-[#E2E8F0]">
                  <td className="px-3 py-2">
                    <div className="flex items-center justify-start gap-1.5">
                      <UserAvatar name={user.name} index={index} />
                      {user.id ? (
                        <Link
                          to={`/tenant-admin/users/${user.id}`}
                          className="text-[11px] font-medium leading-4 text-[#0A192F] transition-colors hover:text-[#14B8A6]"
                        >
                          {user.name}
                        </Link>
                      ) : (
                        <span className="text-[11px] font-medium leading-4 text-[#0A192F]">
                          {user.name}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-3 py-2 text-start text-[11px] leading-4 text-[#64748B]">
                    {user.email}
                  </td>
                  <td className="px-3 py-2 text-start text-[11px] leading-4 text-[#0A192F]">
                    {user.role}
                  </td>
                  <td className="px-3 py-2 text-start">
                    <UserStatusBadge status={user.status} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </DashboardPanel>
  )
}
