import { cn } from '@/common/utils/cn.js'
import SystemStatusMetricCard from './SystemStatusMetricCard.jsx'

export default function SystemStatusMetrics({ metrics, className }) {
  return (
    <section
      dir="rtl"
      className={cn('grid grid-cols-1 gap-2 md:grid-cols-3', className)}
      aria-label="مؤشرات النظام"
    >
      {metrics.map((metric) => (
        <SystemStatusMetricCard key={metric.key} metric={metric} />
      ))}
    </section>
  )
}
