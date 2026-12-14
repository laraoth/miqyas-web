import { cn } from '@/common/utils/cn.js'

export default function SettingsSection({ title, description, children, className }) {
  return (
    <section dir="rtl" className={cn('flex flex-col', className)}>
      <div className="border-b border-[#E2E8F0] px-3 py-2">
        <h2 className="text-[14px] font-bold leading-5 text-[#0A192F]">{title}</h2>
        {description ? (
          <p className="mt-0.5 text-[11px] leading-4 text-[#64748B]">{description}</p>
        ) : null}
      </div>
      <div className="flex flex-col px-3 py-1">{children}</div>
    </section>
  )
}
