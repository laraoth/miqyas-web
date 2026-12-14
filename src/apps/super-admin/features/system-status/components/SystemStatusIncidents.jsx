import { cn } from '@/common/utils/cn.js'
import { HistoryIcon } from './icons.jsx'

export default function SystemStatusIncidents({ className }) {
  return (
    <section
      dir="rtl"
      className={cn(
        'flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white',
        'shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <header className="flex items-center justify-end gap-1 border-b border-[#E2E8F0] bg-[rgba(248,250,252,0.5)] px-2 py-2">
        <h2 className="text-[12px] font-bold leading-6 text-[#0A192F]">آخر الحوادث والأنشطة</h2>
        <HistoryIcon className="text-[#64748B]" />
      </header>

      <p className="px-3 py-6 text-center text-[12px] leading-5 text-[#94A3B8]">
        السيرفر لا يوفّر قائمة حوادث. يظهر هنا فقط ما يرجعه فحص الصحة.
      </p>
    </section>
  )
}
