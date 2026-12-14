import { cn } from '@/common/utils/cn.js'
import { useSystemStatus } from '../../system-status/hooks/useSystemStatus.js'
import DashboardPanel from './DashboardPanel.jsx'

function StatusRow({ label, value, healthy = true }) {
  return (
    <div className="flex items-center justify-between">
      <span
        className={cn(
          'rounded px-1 py-0.5 text-[10.6875px] font-bold leading-4',
          healthy ? 'bg-[#ECFDF5] text-[#10B981]' : 'bg-[#FEF2F2] text-[#DC2626]',
        )}
      >
        {value}
      </span>

      <div className="flex items-center gap-3">
        <span className="text-sm font-medium leading-5 text-[#0A192F]">{label}</span>
        <span
          className={cn('size-1 shrink-0 rounded-full', healthy ? 'bg-[#10B981]' : 'bg-[#DC2626]')}
          aria-hidden="true"
        />
      </div>
    </div>
  )
}

export default function DashboardPlatformStatus({ className }) {
  const { dashboardItems, isLoading, error } = useSystemStatus()

  return (
    <DashboardPanel dir="rtl" className={cn('flex flex-col gap-2 p-2', className)}>
      <h3 className="text-base font-bold leading-6 tracking-[-0.0224609em] text-[#0A192F]">
        حالة المنصة
      </h3>

      {error ? (
        <p className="text-[12px] leading-5 text-[#B91C1C]">{error}</p>
      ) : isLoading && dashboardItems.length === 0 ? (
        <p className="text-[12px] leading-5 text-[#64748B]">جاري فحص الحالة...</p>
      ) : (
        <div className="flex flex-col gap-2">
          {dashboardItems.map((item) => (
            <StatusRow
              key={item.id}
              label={item.label}
              value={item.value}
              healthy={item.healthy !== false}
            />
          ))}
        </div>
      )}
    </DashboardPanel>
  )
}
