import { cn } from '@/common/utils/cn.js'
import OrganizationStatusBadge from '../OrganizationStatusBadge.jsx'

function SummaryField({ label, children, className }) {
  return (
    <div className={cn('flex flex-col items-start gap-1', className)}>
      <span className="text-[10px] font-normal uppercase leading-4 tracking-[0.6px] text-[#64748B]">
        {label}
      </span>
      <div className="text-sm font-bold leading-5 text-[#0F172A]">{children}</div>
    </div>
  )
}

export default function OrganizationDetailsSummaryCard({ organization, className }) {
  return (
    <section
      dir="rtl"
      className={cn(
        'flex flex-col gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-2.5 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] lg:flex-row lg:items-center',
        className,
      )}
    >
      <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryField label="الاسم التجاري">{organization.tradeName}</SummaryField>
        <SummaryField label="نوع المنظمة">{organization.organizationType}</SummaryField>
        <div className="flex flex-col items-start gap-1">
          <span className="text-[10px] font-normal uppercase leading-4 tracking-[0.6px] text-[#64748B]">
            الحالة
          </span>
          <OrganizationStatusBadge status={organization.status} />
        </div>
        <SummaryField label="النطاق الفرعي">
          <span className="font-bold tracking-[-0.03125em] text-[#0D9488]">
            {organization.subdomain}
          </span>
        </SummaryField>
      </div>

      <div
        className={cn(
          'flex size-8 shrink-0 items-center justify-center rounded-xl border text-lg font-bold',
          organization.avatar.bg,
          organization.avatar.border,
          organization.avatar.text,
        )}
      >
        {organization.initials}
      </div>
    </section>
  )
}
