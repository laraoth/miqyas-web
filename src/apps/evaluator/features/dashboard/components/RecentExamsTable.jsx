import { Link } from 'react-router-dom'
import { cn } from '@/common/utils/cn.js'
import DashboardPanel from './DashboardPanel.jsx'
import ExamStatusBadge from './ExamStatusBadge.jsx'

const COLUMNS = [
  { key: 'name', label: 'اسم الاختبار', className: 'min-w-[160px]' },
  { key: 'status', label: 'الحالة', className: 'min-w-[90px]' },
  { key: 'questionCount', label: 'عدد الأسئلة', className: 'min-w-[90px]' },
  { key: 'publishedAt', label: 'تاريخ النشر', className: 'min-w-[110px]' },
]

export default function RecentExamsTable({ exams = [], isLoading = false, className }) {
  return (
    <DashboardPanel dir="rtl" className={cn('overflow-hidden', className)}>
      <div className="flex items-center justify-between border-b border-[#E2E8F0] px-3 py-2">
        <h3 className="text-start text-[13px] font-bold leading-5 text-[#0A192F]">
          أحدث الاختبارات
        </h3>
        <Link
          to="/evaluator/exams"
          className="text-[11px] font-semibold leading-4 text-[#14B8A6] transition-colors hover:text-[#0D9488]"
        >
          عرض الكل
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table dir="rtl" className="w-full min-w-[480px] border-collapse">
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
                  جاري تحميل الاختبارات...
                </td>
              </tr>
            ) : exams.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-[12px] text-[#94A3B8]">
                  لا توجد اختبارات حتى الآن.
                </td>
              </tr>
            ) : (
              exams.map((exam) => (
                <tr key={exam.id} className="border-t border-[#E2E8F0]">
                  <td className="px-3 py-2 text-start text-[11px] font-medium leading-4 text-[#0A192F]">
                    {exam.id ? (
                      <Link
                        to={`/evaluator/exams/${exam.id}`}
                        className="transition-colors hover:text-[#14B8A6]"
                      >
                        {exam.name}
                      </Link>
                    ) : (
                      exam.name
                    )}
                  </td>
                  <td className="px-3 py-2 text-start">
                    <ExamStatusBadge status={exam.status} />
                  </td>
                  <td className="px-3 py-2 text-start text-[11px] leading-4 text-[#0A192F]">
                    {exam.questionCount}
                  </td>
                  <td className="px-3 py-2 text-start text-[11px] leading-4 text-[#64748B]">
                    {exam.publishedAt}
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
