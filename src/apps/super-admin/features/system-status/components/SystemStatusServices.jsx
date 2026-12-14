import { cn } from '@/common/utils/cn.js'
import SystemStatusServiceCard from './SystemStatusServiceCard.jsx'

export default function SystemStatusServices({ services, className }) {
  return (
    <section
      dir="rtl"
      className={cn('grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4', className)}
      aria-label="حالة الخدمات"
    >
      {services.map((service) => (
        <SystemStatusServiceCard key={service.key} service={service} />
      ))}
    </section>
  )
}
