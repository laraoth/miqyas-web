import { useNavigate } from 'react-router-dom'
import { cn } from '@/common/utils/cn.js'
import OrganizationAvatar from './OrganizationAvatar.jsx'
import OrganizationStatusBadge from './OrganizationStatusBadge.jsx'
import OrganizationsPagination from './OrganizationsPagination.jsx'
import OrganizationsTableToolbar from './OrganizationsTableToolbar.jsx'
import { BanIcon, CheckCircleIcon, EditIcon, TrashIcon } from './icons.jsx'

const COLUMNS = [
  { key: 'name', label: 'اسم المنظمة' },
  { key: 'subdomain', label: 'النطاق' },
  { key: 'status', label: 'الحالة' },
  { key: 'registeredAt', label: 'تاريخ التسجيل' },
  { key: 'users', label: 'المستخدمين' },
  { key: 'actions', label: 'الإجراءات' },
]

export default function OrganizationsTable({
  organizations,
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange,
  isLoading = false,
  isSubmitting = false,
  totalCount = 0,
  onSuspend,
  onReactivate,
  className,
}) {
  const navigate = useNavigate()

  return (
    <section
      dir="rtl"
      className={cn(
        'overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white',
        'shadow-[0px_1px_3px_rgba(0,0,0,0.1),0px_1px_2px_rgba(0,0,0,0.06)]',
        className,
      )}
      aria-label="جدول المنظمات"
    >
      <OrganizationsTableToolbar
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        activeFilter={activeFilter}
        onFilterChange={onFilterChange}
      />

      <div className="overflow-x-auto">
        <table dir="rtl" className="w-full min-w-[900px] border-collapse">
          <thead>
            <tr className="bg-[rgba(248,250,252,0.5)]">
              {COLUMNS.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className="px-2 py-1.5 text-start text-[10px] font-semibold uppercase leading-4 tracking-[0.0136719em] text-[#64748B]"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-2 py-6 text-center text-sm text-[#64748B]">
                  جاري تحميل المنظمات...
                </td>
              </tr>
            ) : organizations.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-2 py-6 text-center text-sm text-[#64748B]">
                  لا توجد منظمات مطابقة للبحث.
                </td>
              </tr>
            ) : (
              organizations.map((org) => (
                <tr
                  key={org.id}
                  className="group cursor-pointer border-t border-[#E2E8F0] bg-white transition-colors hover:bg-[#F8FAFC]"
                  onClick={() => navigate(`/super-admin/organizations/${org.id}`)}
                >
                  <td className="px-2 py-1.5">
                    <div className="flex items-center justify-start gap-3">
                      <OrganizationAvatar initials={org.initials} avatar={org.avatar} />
                      <div className="flex min-w-0 flex-col items-start gap-0.5">
                        <span className="text-sm font-semibold leading-5 tracking-[0.00292969em] text-[#0A192F]">
                          {org.name}
                        </span>
                        <span className="text-xs leading-4 tracking-[0.00195312em] text-[#64748B]">
                          {org.email}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-2 py-1.5 text-start">
                    <span className="inline-flex rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1 py-[3px] text-xs leading-4 text-[#64748B]">
                      {org.subdomain}
                    </span>
                  </td>
                  <td className="px-2 py-1.5 text-start">
                    <OrganizationStatusBadge status={org.status} />
                  </td>
                  <td className="px-2 py-1.5 text-start text-xs leading-4 tracking-[0.00585938em] text-[#64748B]">
                    {org.registeredAt}
                  </td>
                  <td className="px-2 py-1.5 text-center">
                    <span className="text-xs leading-4 text-[#64748B]">-</span>
                  </td>
                  <td className="px-2 py-1.5">
                    <div className="flex items-center justify-center gap-1 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation()
                          navigate(`/super-admin/organizations/${org.id}`)
                        }}
                        className="inline-flex size-7 items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#0A192F]"
                        aria-label={`تعديل ${org.name}`}
                      >
                        <EditIcon />
                      </button>
                      {org.status === 'suspended' ? (
                        <button
                          type="button"
                          disabled={isSubmitting}
                          onClick={(event) => {
                            event.stopPropagation()
                            onReactivate?.(org)
                          }}
                          className="inline-flex size-7 items-center justify-center rounded-lg text-[#059669] transition-colors hover:bg-[#ECFDF5] disabled:opacity-50"
                          aria-label={`إعادة تفعيل ${org.name}`}
                          title="إعادة التفعيل"
                        >
                          <CheckCircleIcon className="size-3.5" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={isSubmitting}
                          onClick={(event) => {
                            event.stopPropagation()
                            onSuspend?.(org)
                          }}
                          className="inline-flex size-7 items-center justify-center rounded-lg text-[#DC2626] transition-colors hover:bg-[#FEF2F2] disabled:opacity-50"
                          aria-label={`تعليق ${org.name}`}
                          title="تعليق المنظمة"
                        >
                          <BanIcon className="size-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={(event) => event.stopPropagation()}
                        className="inline-flex size-7 items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-[#FFF1F2] hover:text-[#EF4444]"
                        aria-label={`حذف ${org.name}`}
                        disabled
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <OrganizationsPagination
        currentPage={1}
        totalPages={1}
        from={organizations.length > 0 ? 1 : 0}
        to={organizations.length}
        total={totalCount}
      />
    </section>
  )
}
