import { cn } from '@/common/utils/cn.js'

function AccountField({ label, value, children }) {
  return (
    <div className="flex flex-col items-start gap-0.5 border-b border-[#F1F5F9] pb-2">
      <span className="text-[11px] font-medium leading-4 text-[#94A3B8]">{label}</span>
      {children ?? (
        <span className="text-[13px] font-semibold leading-5 text-[#0F172A]">{value}</span>
      )}
    </div>
  )
}

export default function UserAccountInfo({ user, className }) {
  return (
    <section
      dir="rtl"
      className={cn(
        'overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <div className="border-b border-[#E2E8F0] px-3 py-2">
        <h2 className="text-[13px] font-bold leading-5 text-[#0F172A]">معلومات الحساب</h2>
      </div>

      <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2">
        <AccountField label="الاسم الكامل" value={user.fullName} />
        <AccountField label="البريد الإلكتروني المؤسسي" value={user.email} />
        <AccountField label="الرقم الوظيفي" value={user.employeeId} />
        <AccountField label="الإدارة / القسم" value={user.departmentDetail} />
        <AccountField label="الدور في النظام" value={user.systemRole} />
        <AccountField label="حالة الحساب">
          <div className="flex items-center gap-1">
            <span className="text-[13px] font-semibold leading-5 text-[#0F172A]">
              {user.accountStatus}
            </span>
            {user.status === 'active' && (
              <span className="size-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
            )}
          </div>
        </AccountField>
      </div>
    </section>
  )
}
