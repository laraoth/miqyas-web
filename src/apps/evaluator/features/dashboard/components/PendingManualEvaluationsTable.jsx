import { Link } from 'react-router-dom'
import { cn } from '@/common/utils/cn.js'
import DashboardPanel from './DashboardPanel.jsx'

const COLUMNS = [
  { key: 'candidate', label: 'المرشح', className: 'min-w-[120px]' },
  { key: 'exam', label: 'الاختبار', className: 'min-w-[140px]' },
  { key: 'question', label: 'السؤال', className: 'min-w-[200px]' },
  { key: 'submittedAt', label: 'تاريخ الإرسال', className: 'min-w-[100px]' },
  { key: 'actions', label: 'الإجراءات', className: 'min-w-[80px]' },
]

export default function PendingManualEvaluationsTable({
  evaluations = [],
  isLoading = false,
  className,
}) {
  return (
    <DashboardPanel dir="rtl" className={cn('overflow-hidden', className)}>
      <div className="flex items-center justify-between border-b border-[#E2E8F0] px-3 py-2">
        <h3 className="text-start text-[13px] font-bold leading-5 text-[#0A192F]">
          تقييمات بانتظار التصحيح اليدوي
        </h3>
        <Link
          to="/evaluator/manual-grading"
          className="text-[11px] font-semibold leading-4 text-[#14B8A6] transition-colors hover:text-[#0D9488]"
        >
          عرض الكل
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table dir="rtl" className="w-full min-w-[640px] border-collapse">
          <thead>
            <tr className="bg-[#F9FAFB]">
              {COLUMNS.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn(
                    'px-3 py-2 text-start text-[10px] font-semibold uppercase leading-4 text-[#64748B]',
                    column.className,
                  )}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-[12px] text-[#64748B]">
                  جاري تحميل التقييمات المعلّقة...
                </td>
              </tr>
            ) : evaluations.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-[12px] text-[#94A3B8]">
                  لا توجد تقييمات بانتظار التصحيح.
                </td>
              </tr>
            ) : (
              evaluations.map((row) => (
                <tr key={row.id} className="border-t border-[#E2E8F0]">
                  <td className="px-3 py-2 text-start text-[11px] font-medium leading-4 text-[#0A192F]">
                    {row.candidateName}
                  </td>
                  <td className="px-3 py-2 text-start text-[11px] leading-4 text-[#0A192F]">
                    {row.examName}
                  </td>
                  <td className="max-w-[240px] truncate px-3 py-2 text-start text-[11px] leading-4 text-[#64748B]">
                    {row.questionText}
                  </td>
                  <td className="px-3 py-2 text-start text-[11px] leading-4 text-[#64748B]">
                    {row.submittedAt}
                  </td>
                  <td className="px-3 py-2 text-start">
                    <Link
                      to="/evaluator/manual-grading"
                      className="text-[11px] font-semibold leading-4 text-[#14B8A6] transition-colors hover:text-[#0D9488]"
                    >
                      تصحيح
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </DashboardPanel>
  )
}
