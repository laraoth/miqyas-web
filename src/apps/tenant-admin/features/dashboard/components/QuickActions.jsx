import { Link } from 'react-router-dom'
import { cn } from '@/common/utils/cn.js'

function UserPlusIcon({ className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 25 20" fill="currentColor" aria-hidden="true">
      <path d="M12.5 10a4.375 4.375 0 100-8.75 4.375 4.375 0 000 8.75zM2.5 18.125a7.5 7.5 0 0115 0H2.5zM20 5v3.75h3.75V12H20v3.75h-2.5V12h-3.75V8.75H17.5V5H20z" />
    </svg>
  )
}

function GroupIcon({ className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M10 2.5L1.25 7.5 10 12.5l8.75-5L10 2.5zm0 11.25L1.25 8.75v3.75L10 18.75l8.75-6.25V8.75L10 13.75z" />
    </svg>
  )
}

function AssignmentIcon({ className }) {
  return (
    <svg className={className} width="15" height="20" viewBox="0 0 15 20" fill="currentColor" aria-hidden="true">
      <path d="M2.5 0h10a1.25 1.25 0 011.25 1.25v17.5A1.25 1.25 0 0112.5 20h-10A1.25 1.25 0 011.25 18.75V1.25A1.25 1.25 0 012.5 0zm1.25 3.75v1.25h7.5V3.75h-7.5zm0 3.75v1.25h7.5V7.5h-7.5z" />
    </svg>
  )
}

const ACTIONS = [
  {
    key: 'create-user',
    title: 'إنشاء مستخدم',
    description: 'أضف أعضاء جدد إلى فريقك',
    to: '/tenant-admin/users',
    icon: UserPlusIcon,
    iconBg: 'bg-[rgba(20,184,166,0.1)]',
    iconColor: 'text-[#14B8A6]',
  },
  {
    key: 'create-group',
    title: 'إنشاء مجموعة',
    description: 'تنظيم المستخدمين في مجموعات عمل',
    to: '/tenant-admin/groups',
    icon: GroupIcon,
    iconBg: 'bg-[rgba(37,99,235,0.1)]',
    iconColor: 'text-[#2563EB]',
  },
  {
    key: 'assign',
    title: 'تعيين تسجيل',
    description: 'ربط المستخدمين بالدورات والتقييمات',
    to: '/tenant-admin/exams',
    icon: AssignmentIcon,
    iconBg: 'bg-[rgba(147,51,234,0.1)]',
    iconColor: 'text-[#9333EA]',
  },
]

export default function QuickActions({ className }) {
  return (
    <section dir="rtl" className={cn('flex flex-col gap-2', className)} aria-label="إجراءات سريعة">
      <h3 className="text-start text-sm font-bold leading-5 text-[#0A192F]">إجراءات سريعة</h3>

      <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
        {ACTIONS.map((action) => {
          const Icon = action.icon

          return (
            <Link
              key={action.key}
              to={action.to}
              className={cn(
                'flex items-center justify-between gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-3 text-start',
                'transition-colors duration-base hover:bg-[#F9FAFB]',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6]',
              )}
            >
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-bold leading-5 text-[#0A192F]">{action.title}</p>
                <p className="text-[10px] leading-4 text-[#64748B]">{action.description}</p>
              </div>

              <div
                className={cn(
                  'flex size-5 shrink-0 items-center justify-center rounded-xl',
                  action.iconBg,
                )}
              >
                <Icon className={action.iconColor} />
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
