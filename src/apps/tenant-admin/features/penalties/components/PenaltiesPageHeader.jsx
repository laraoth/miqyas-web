import { cn } from '@/common/utils/cn.js'

export default function PenaltiesPageHeader({ className }) {
  return (
    <header dir="rtl" className={cn('flex flex-col gap-1', className)}>
      <h1 className="text-lg font-bold leading-6 tracking-wide text-[#0A192F]">
        إدارة العقوبات
      </h1>
      <p className="text-[13px] leading-5 text-[#64748B]">
        إدارة قواعد العقوبات، وعرض العقوبات المطبّقة على جلسات الاختبار.
      </p>
    </header>
  )
}
