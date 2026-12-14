import { cn } from '@/common/utils/cn.js'
import { ServiceIcon } from './icons.jsx'

export default function SystemStatusServiceCard({ service, className }) {
  return (
    <article
      className={cn(
        'flex flex-col gap-0.5 rounded-2xl border border-[#E2E8F0] bg-white p-2',
        'shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <span
          className={cn(
            'rounded-lg border px-1.5 py-0.5 text-[9px] font-bold leading-4',
            service.healthy === false
              ? 'border-[#FECACA] bg-[#FEF2F2] text-[#DC2626]'
              : 'border-[#D1FAE5] bg-[#ECFDF5] text-[#10B981]',
          )}
        >
          {service.badge}
        </span>
        <div className="flex size-5 items-center justify-center rounded-lg bg-[#F8FAFC] text-[#0A192F]">
          <ServiceIcon name={service.icon} />
        </div>
      </div>

      <h3 className="pt-1.5 text-start text-sm font-bold leading-6 text-[#0A192F]">{service.name}</h3>
      <p className="text-start text-[10px] leading-4 text-[#64748B]">{service.metric}</p>
    </article>
  )
}
