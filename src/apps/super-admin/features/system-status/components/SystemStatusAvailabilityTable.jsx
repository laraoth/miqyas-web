import { cn } from '@/common/utils/cn.js'
import { ChartIcon } from './icons.jsx'

const COLUMNS = [
  { key: 'lastCheck', label: 'آخر فحص' },
  { key: 'availability', label: 'التوفر' },
  { key: 'status', label: 'الحالة الحالية' },
  { key: 'service', label: 'الخدمة' },
]

function StatusDot({ healthy = true, label }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 text-[9px] font-medium leading-4',
        healthy ? 'text-[#10B981]' : 'text-[#DC2626]',
      )}
    >
      <span>{label}</span>
      <span
        className={cn('size-1 shrink-0 rounded-full', healthy ? 'bg-[#10B981]' : 'bg-[#DC2626]')}
        aria-hidden="true"
      />
    </span>
  )
}

export default function SystemStatusAvailabilityTable({ rows, className }) {
  return (
    <section
      dir="rtl"
      className={cn(
        'overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white',
        'shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <header className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[rgba(248,250,252,0.5)] px-2 py-2">
        <span className="text-[11px] leading-4 text-[#64748B]">من فحص الصحة الحالي</span>
        <div className="flex items-center gap-1">
          <h2 className="text-[12px] font-bold leading-6 text-[#0A192F]">
            توافر المنصة وتاريخ الحالة
          </h2>
          <ChartIcon className="text-[#64748B]" />
        </div>
      </header>

      <div className="overflow-x-auto">
        <table dir="rtl" className="w-full min-w-[560px] border-collapse">
          <thead>
            <tr className="bg-[#F8FAFC]">
              {COLUMNS.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className="px-2 py-1.5 text-start text-[10px] font-semibold leading-4 text-[#64748B]"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-2 py-6 text-center text-[12px] text-[#94A3B8]">
                  لا تتوفر بيانات توافر من السيرفر حالياً.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="border-t border-[#E2E8F0]">
                  <td className="px-2 py-1.5 text-start text-[11px] leading-4 text-[#64748B]">
                    {row.lastCheck}
                  </td>
                  <td className="px-2 py-1.5 text-start text-xs leading-4 text-[#64748B]">
                    {row.availability}
                  </td>
                  <td className="px-2 py-1.5 text-start">
                    <StatusDot label={row.status} healthy={row.healthy !== false} />
                  </td>
                  <td className="px-2 py-1.5 text-start text-xs font-medium leading-4 text-[#0A192F]">
                    {row.service}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
