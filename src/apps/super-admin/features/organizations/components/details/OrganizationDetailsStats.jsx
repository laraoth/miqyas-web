import { cn } from '@/common/utils/cn.js'
import OrganizationDetailsStatCard from './OrganizationDetailsStatCard.jsx'

export default function OrganizationDetailsStats({ stats, className }) {
  return (
    <section
      dir="rtl"
      className={cn('grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4', className)}
      aria-label="إحصائيات المنظمة"
    >
      {stats.map((stat) => (
        <OrganizationDetailsStatCard key={stat.key} stat={stat} />
      ))}
    </section>
  )
}
