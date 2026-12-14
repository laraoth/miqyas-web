import { Link } from 'react-router-dom'
import { cn } from '@/common/utils/cn.js'
import DashboardPanel from './DashboardPanel.jsx'

function MoreVerticalIcon({ className }) {
  return (
    <svg
      className={className}
      width="4"
      height="16"
      viewBox="0 0 4 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="2" cy="2" r="1.25" fill="currentColor" />
      <circle cx="2" cy="8" r="1.25" fill="currentColor" />
      <circle cx="2" cy="14" r="1.25" fill="currentColor" />
    </svg>
  )
}

function OrganizationAvatar({ letter, className }) {
  return (
    <span
      className={cn(
        'flex size-4 shrink-0 items-center justify-center rounded bg-[#F1F5F9]',
        'text-[15px] font-bold leading-[19px] text-[#94A3B8]',
        className,
      )}
    >
      {letter}
    </span>
  )
}

function OrganizationStatusBadge({ status }) {
  if (status === 'active') {
    return (
      <span className="inline-flex rounded-full bg-[#D1FAE5] px-3 py-[5px] text-[10.5px] font-bold leading-4 text-[#047857]">
        نشط
      </span>
    )
  }

  if (status === 'suspended') {
    return (
      <span className="inline-flex rounded-full bg-[#FFE4E6] px-3 py-[5px] text-xs font-bold leading-4 tracking-[-0.04em] text-[#BE123C]">
        موقوف
      </span>
    )
  }

  return (
    <span className="inline-flex flex-col items-center rounded-full bg-[#FEF3C7] px-3 py-[5px] text-center leading-4">
      <span className="text-xs font-bold tracking-[0.00683594em] text-[#B45309]">
        قيد
      </span>
      <span className="text-[10.3125px] font-bold text-[#B45309]">الانتظار</span>
    </span>
  )
}

const ORGANIZATIONS = [
  {
    id: 'aramco',
    name: 'شركة أرامكو السعودية',
    letter: 'A',
    subdomain: 'aramco.eae.com',
    status: 'active',
    createdAt: ['12 أكتوبر', '2023'],
  },
  {
    id: 'neom',
    name: 'نيوم للمشاريع المستدامة',
    letter: 'N',
    subdomain: 'neom.eae.com',
    status: 'active',
    createdAt: ['15 أكتوبر', '2023'],
  },
  {
    id: 'sabic',
    name: 'شركة سابك للصناعات',
    letter: 'S',
    subdomain: 'sabic.eae.com',
    status: 'suspended',
    createdAt: ['18 أكتوبر', '2023'],
  },
  {
    id: 'mcit',
    name: 'وزارة الاتصالات وتقنية المعلومات',
    letter: 'M',
    subdomain: 'mcit.eae.com',
    status: 'pending',
    createdAt: ['22 أكتوبر', '2023'],
  },
]

const COLUMNS = [
  { key: 'name', label: 'اسم المنظمة', className: 'min-w-[180px]' },
  { key: 'subdomain', label: 'النطاق الفرعي', className: 'min-w-[120px]' },
  { key: 'status', label: 'الحالة', className: 'min-w-[100px]' },
  { key: 'createdAt', label: 'تاريخ الإنشاء', className: 'min-w-[90px]' },
  { key: 'actions', label: 'الإجراءات', className: 'w-[80px]' },
]

export default function DashboardRecentOrganizations({ className }) {
  return (
    <DashboardPanel dir="rtl" className={cn('overflow-hidden', className)}>
      <div className="flex items-center justify-between px-2 py-2">
        <h3 className="text-sm font-bold leading-6 text-[#0A192F]">
          المنظمات الأخيرة
        </h3>
        <Link
          to="/super-admin/organizations"
          className="text-sm font-semibold leading-5 tracking-[-0.0283203em] text-[#14B8A6] transition-colors hover:text-[#0D9488]"
        >
          عرض الكل
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table dir="rtl" className="w-full min-w-[640px] border-collapse">
          <thead>
            <tr className="bg-[#F8FAFC]">
              {COLUMNS.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn(
                    'px-2 py-2 text-start text-[11px] font-semibold leading-4 text-[#64748B]',
                    column.className,
                  )}
                >
                  {column.key === 'createdAt' ? (
                    <span className="block">
                      تاريخ
                      <br />
                      الإنشاء
                    </span>
                  ) : (
                    column.label
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ORGANIZATIONS.map((org) => (
              <tr
                key={org.id}
                className="border-t border-[#F1F5F9]"
              >
                <td className="px-2 py-2">
                  <div className="flex items-center justify-start gap-2">
                    <OrganizationAvatar letter={org.letter} />
                    <span className="text-start text-xs font-medium leading-4 text-[#0A192F]">
                      {org.name}
                    </span>
                  </div>
                </td>
                <td className="px-2 py-2 text-start text-xs leading-4 tracking-[-0.03125em] text-[#64748B]">
                  {org.subdomain}
                </td>
                <td className="px-2 py-2 text-start">
                  <OrganizationStatusBadge status={org.status} />
                </td>
                <td className="px-2 py-2 text-start text-xs leading-4 tracking-[-0.002em] text-[#64748B]">
                  {org.createdAt[0]}
                  <br />
                  {org.createdAt[1]}
                </td>
                <td className="px-2 py-2 text-start">
                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded p-1 text-[#94A3B8] transition-colors hover:bg-[#F8FAFC] hover:text-[#64748B]"
                    aria-label={`إجراءات ${org.name}`}
                  >
                    <MoreVerticalIcon />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardPanel>
  )
}
