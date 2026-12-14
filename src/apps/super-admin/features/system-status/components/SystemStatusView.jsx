import { cn } from '@/common/utils/cn.js'
import { useSystemStatus } from '../hooks/useSystemStatus.js'
import SystemStatusAvailabilityTable from './SystemStatusAvailabilityTable.jsx'
import SystemStatusBanner from './SystemStatusBanner.jsx'
import SystemStatusIncidents from './SystemStatusIncidents.jsx'
import SystemStatusMetrics from './SystemStatusMetrics.jsx'
import SystemStatusPageHeader from './SystemStatusPageHeader.jsx'
import SystemStatusServices from './SystemStatusServices.jsx'

export default function SystemStatusView() {
  const {
    overall,
    services,
    metrics,
    availabilityRows,
    isLoading,
    error,
    refetch,
  } = useSystemStatus()

  return (
    <div dir="rtl" className="flex flex-col gap-2 p-3">
      <SystemStatusPageHeader onRefresh={refetch} isRefreshing={isLoading} />

      {error ? (
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
          {error}
        </div>
      ) : null}

      {isLoading && !overall ? (
        <p className="rounded-2xl border border-[#E2E8F0] bg-white px-3 py-6 text-center text-sm text-[#64748B]">
          جاري فحص حالة النظام...
        </p>
      ) : null}

      {overall ? <SystemStatusBanner status={overall} /> : null}
      {services.length ? <SystemStatusServices services={services} /> : null}
      {metrics.length ? <SystemStatusMetrics metrics={metrics} /> : null}

      <div className="grid grid-cols-1 gap-2 xl:grid-cols-[minmax(0,1fr)_300px]">
        <SystemStatusAvailabilityTable rows={availabilityRows} />
        <SystemStatusIncidents />
      </div>
    </div>
  )
}
