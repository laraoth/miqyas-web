import { Link } from 'react-router-dom'
import { cn } from '@/common/utils/cn.js'
import ExamStatusBadge from '../../exams/components/ExamStatusBadge.jsx'
import DashboardPanel from './DashboardPanel.jsx'

function AssessmentIcon({ className }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M2 2h12v12H2V2zm2 2v8h8V4H4zm1 1h6v1.5H5V5zm0 2.5h6V9H5V7.5z" />
    </svg>
  )
}

export default function RecentExams({ exams = [], isLoading = false, className }) {
  return (
    <DashboardPanel dir="rtl" className={cn('flex flex-col gap-2 p-3', className)}>
      <div className="flex items-center justify-between">
        <h3 className="text-start text-[13px] font-bold leading-5 text-[#0A192F]">
          أحدث الاختبارات
        </h3>
        <Link
          to="/tenant-admin/exams"
          className="text-[11px] font-semibold leading-4 text-[#14B8A6] transition-colors hover:text-[#0D9488]"
        >
          عرض الكل
        </Link>
      </div>

      {isLoading ? (
        <p className="py-4 text-center text-[12px] text-[#64748B]">جاري تحميل الاختبارات...</p>
      ) : exams.length === 0 ? (
        <p className="py-4 text-center text-[12px] text-[#94A3B8]">لا توجد اختبارات حتى الآن.</p>
      ) : (
        <div className="flex flex-col gap-2">
          {exams.map((exam) => (
            <Link
              key={exam.id}
              to={exam.id ? `/tenant-admin/exams/${exam.id}` : '/tenant-admin/exams'}
              className="flex items-center justify-between gap-2 rounded-xl bg-[#F9FAFB] p-2 transition-colors hover:bg-[#F1F5F9]"
            >
              <div className="flex min-w-0 items-center gap-2">
                <div className="flex size-4 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#14B8A6]">
                  <AssessmentIcon />
                </div>
                <div className="min-w-0 text-start">
                  <p className="truncate text-[11px] font-bold leading-4 text-[#0A192F]">
                    {exam.name}
                  </p>
                  <p className="text-[10px] leading-4 text-[#64748B]">
                    {exam.publishedAt && exam.publishedAt !== '—'
                      ? `تاريخ النشر: ${exam.publishedAt}`
                      : 'غير منشور'}
                  </p>
                </div>
              </div>

              <ExamStatusBadge status={exam.status} />
            </Link>
          ))}
        </div>
      )}
    </DashboardPanel>
  )
}
