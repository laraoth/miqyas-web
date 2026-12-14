import { cn } from '@/common/utils/cn.js'
import { InfoIcon } from '../icons.jsx'

function DetailField({ label, children, valueClassName }) {
  return (
    <div className="flex flex-col items-start gap-0.5">
      <span className="text-xs leading-4 tracking-[-0.0322266em] text-[#64748B]">{label}</span>
      <span
        className={cn(
          'text-xs font-medium leading-4 tracking-[-0.015625em] text-[#0F172A]',
          valueClassName,
        )}
      >
        {children}
      </span>
    </div>
  )
}

export default function OrganizationDetailsInfo({ organization, className }) {
  const domains =
    organization.domains?.length > 0 ? organization.domains.join('، ') : organization.subdomain

  return (
    <section
      dir="rtl"
      className={cn(
        'overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white',
        'shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <header className="flex items-center justify-end gap-1 border-b border-[#E2E8F0] px-2 py-2">
        <h2 className="text-base font-bold leading-6 tracking-[-0.0410156em] text-[#0F172A]">
          معلومات المنظمة
        </h2>
        <InfoIcon className="text-[#14B8A6]" />
      </header>

      <div className="grid grid-cols-1 gap-2 p-2 md:grid-cols-2">
        <DetailField label="معرّف المنظمة">{organization.id}</DetailField>
        <DetailField label="اسم المنظمة">{organization.name}</DetailField>
        <DetailField label="نوع المنظمة">{organization.organizationType}</DetailField>
        <DetailField label="البريد الإلكتروني الأساسي">{organization.email}</DetailField>
        <DetailField label="النطاق / النطاقات" valueClassName="text-[#0D9488]">
          {domains}
        </DetailField>
        <DetailField label="الحالة">{organization.status}</DetailField>
      </div>
    </section>
  )
}
