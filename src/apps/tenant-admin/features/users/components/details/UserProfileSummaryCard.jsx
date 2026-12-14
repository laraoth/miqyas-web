import { cn } from '@/common/utils/cn.js'

function InfoField({ label, value, className }) {
  return (
    <div className={cn('flex flex-col items-start gap-0.5', className)}>
      <span className="text-[11px] font-medium leading-4 text-[#94A3B8]">{label}</span>
      <span className="text-[13px] font-semibold leading-5 text-[#0F172A]">{value}</span>
    </div>
  )
}

export default function UserProfileSummaryCard({ user, className }) {
  const initial = user.name.trim().charAt(0)
  const statusBadge =
    user.status === 'active'
      ? { label: 'نشط', className: 'bg-[#10B981]' }
      : user.status === 'pending'
        ? { label: 'معلق', className: 'bg-[#F59E0B]' }
        : { label: 'غير نشط', className: 'bg-[#64748B]' }

  return (
    <section
      dir="rtl"
      className={cn(
        'relative isolate overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-3',
        'shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <div
        className="pointer-events-none absolute -end-16 -top-16 size-32 rounded-full bg-[rgba(30,64,175,0.05)]"
        aria-hidden="true"
      />

      <div className="relative z-[1] flex flex-col gap-3 lg:flex-row lg:items-start lg:gap-4">
        <div className="grid min-w-0 flex-1 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <InfoField label="البريد الإلكتروني" value={user.email} />
          <InfoField label="رقم الهاتف" value={user.phone} />
          <InfoField label="الإدارة" value={user.department} />
          <InfoField label="تاريخ الانضمام" value={user.joinDate} />
          <InfoField label="الدور الوظيفي" value={user.jobRole} />
          <InfoField label="معرف الموظف" value={user.employeeId} />
        </div>

        <div className="relative mx-auto shrink-0 lg:mx-0">
          <div
            className={cn(
              'flex size-16 items-center justify-center rounded-2xl border-4 border-[#F8FAFC] text-2xl font-bold',
              user.avatarColor,
            )}
            aria-hidden="true"
          >
            {initial}
          </div>
          <span
            className={cn(
              'absolute -bottom-1 start-1/2 -translate-x-1/2 rounded-full border-2 border-white px-2 py-0.5 text-[10px] font-bold leading-4 text-white',
              statusBadge.className,
            )}
          >
            {statusBadge.label}
          </span>
        </div>
      </div>
    </section>
  )
}
