import { cn } from '@/common/utils/cn.js'

export default function SecurityPoliciesPageHeader({ className }) {
  return (
    <header
      dir="rtl"
      className={cn('flex flex-col items-start gap-1', className)}
    >
      <h1 className="text-lg font-bold leading-6 tracking-wide text-[#0A192F]">
        سياسات الأمان
      </h1>
      <p className="text-[13px] leading-5 text-[#64748B]">
        إدارة إعدادات الأمان وسياسات الوصول الخاصة بالمؤسسة.
      </p>
    </header>
  )
}
