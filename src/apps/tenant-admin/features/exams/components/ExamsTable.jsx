import { Link } from 'react-router-dom'
import { cn } from '@/common/utils/cn.js'
import { getExamTypeLabel } from '../constants/examConstants.js'
import ExamActionsMenu from './ExamActionsMenu.jsx'
import ExamStatusBadge from './ExamStatusBadge.jsx'

const COLUMNS = [
  { key: 'name', label: 'اسم الامتحان' },
  { key: 'code', label: 'كود الامتحان' },
  { key: 'type', label: 'النوع' },
  { key: 'status', label: 'الحالة' },
  { key: 'questions', label: 'عدد الأسئلة', className: 'text-center' },
  { key: 'duration', label: 'مدة الامتحان', className: 'text-center' },
  { key: 'actions', label: 'الإجراءات', className: 'text-center' },
]

export default function ExamsTable({
  exams,
  basePath = '/tenant-admin/exams',
  isSubmitting = false,
  onEdit,
  onPublish,
  onArchive,
  onDelete,
  className,
}) {
  return (
    <div
      dir="rtl"
      className={cn(
        'rounded-2xl border border-[#E2E8F0] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[920px] border-collapse">
          <thead>
            <tr className="bg-[#F8FAFC]">
              {COLUMNS.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn(
                    'px-3 py-2 text-start text-[13px] font-semibold leading-5 text-[#334155]',
                    column.className,
                  )}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {exams.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-sm text-[#94A3B8]">
                  لا توجد امتحانات مطابقة للبحث أو الفلاتر الحالية.
                </td>
              </tr>
            ) : (
              exams.map((exam) => (
                <tr key={exam.id} className="border-t border-[#E2E8F0]">
                  <td className="px-3 py-2">
                    <Link
                      to={`${basePath}/${exam.id}`}
                      className="text-[13px] font-bold leading-5 text-[#0A192F] transition-colors hover:text-[#14B8A6]"
                    >
                      {exam.name}
                    </Link>
                  </td>
                  <td className="px-3 py-2 text-[12px] leading-4 text-[#64748B]">{exam.code}</td>
                  <td className="px-3 py-2 text-[12px] leading-4 text-[#475569]">
                    {getExamTypeLabel(exam.type)}
                  </td>
                  <td className="px-3 py-2">
                    <ExamStatusBadge status={exam.status} />
                  </td>
                  <td className="px-3 py-2 text-center text-[12px] font-medium text-[#0A192F]">
                    {exam.totalQuestions}
                  </td>
                  <td className="px-3 py-2 text-center text-[12px] font-medium text-[#0A192F]">
                    {exam.durationMinutes} د
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex justify-center">
                      <ExamActionsMenu
                        exam={exam}
                        basePath={basePath}
                        disabled={isSubmitting}
                        onEdit={onEdit}
                        onPublish={onPublish}
                        onArchive={onArchive}
                        onDelete={onDelete}
                      />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
