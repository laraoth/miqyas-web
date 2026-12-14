import { Link } from 'react-router-dom'
import { cn } from '@/common/utils/cn.js'
import DashboardPanel from './DashboardPanel.jsx'
import DonutChart from './charts/DonutChart.jsx'

export default function ResultPublicationStatus({
  segments = [],
  isLoading = false,
  className,
}) {
  return (
    <DashboardPanel dir="rtl" className={cn('flex flex-col gap-2 p-3', className)}>
      <div className="flex items-center justify-between">
        <h3 className="text-start text-[13px] font-bold leading-5 text-[#0A192F]">
          حالة نشر النتائج
        </h3>
        <Link
          to="/evaluator/result-publication"
          className="text-[11px] font-semibold leading-4 text-[#14B8A6] transition-colors hover:text-[#0D9488]"
        >
          التفاصيل
        </Link>
      </div>

      {isLoading ? (
        <p className="py-8 text-center text-[12px] text-[#64748B]">جاري تحميل حالة النشر...</p>
      ) : (
        <DonutChart segments={segments} size={140} strokeWidth={22} />
      )}
    </DashboardPanel>
  )
}
