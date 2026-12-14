import { cn } from '@/common/utils/cn.js'
import { deriveCompetencyIds, formatDuration } from '../constants/examsData.js'
import ExamActionsMenu from './ExamActionsMenu.jsx'
import ExamStatusBadge from './ExamStatusBadge.jsx'

const COLUMNS = [
  { key: 'name', label: 'اسم الاختبار' },
  { key: 'questions', label: 'عدد الأسئلة', className: 'text-center' },
  { key: 'competencies', label: 'عدد الكفاءات', className: 'text-center' },
  { key: 'duration', label: 'مدة الاختبار' },
  { key: 'status', label: 'الحالة' },
  { key: 'createdAt', label: 'تاريخ الإنشاء' },
  { key: 'actions', label: 'الإجراءات', className: 'text-center' },
]

export default function ExamsTable({
  exams,
  questions,
  onViewDetails,
  onEdit,
  onPublish,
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
        <table className="w-full min-w-[960px] border-collapse">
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
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center">
                  <p className="text-[13px] leading-5 text-[#94A3B8]">
                    لا توجد اختبارات مطابقة للبحث أو الفلاتر الحالية.
                  </p>
                </td>
              </tr>
            ) : (
              exams.map((exam) => {
                const competencyCount = deriveCompetencyIds(exam.questionIds, questions).length

                return (
                  <tr key={exam.id} className="border-t border-[#E2E8F0]">
                    <td className="px-3 py-2">
                      <button
                        type="button"
                        onClick={() => onViewDetails?.(exam)}
                        className="text-start text-[13px] font-bold leading-5 text-[#0A192F] transition-colors hover:text-[#14B8A6]"
                      >
                        {exam.name}
                      </button>
                    </td>
                    <td className="px-3 py-2 text-center">
                      <span className="inline-flex min-w-4 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 text-[11px] font-medium leading-4 text-[#0A192F]">
                        {exam.questionIds.length}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-center">
                      <span className="inline-flex min-w-4 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 text-[11px] font-medium leading-4 text-[#0A192F]">
                        {competencyCount}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-start text-[11px] leading-4 text-[#64748B]">
                      {formatDuration(exam.duration)}
                    </td>
                    <td className="px-3 py-2 text-start">
                      <ExamStatusBadge status={exam.status} />
                    </td>
                    <td className="px-3 py-2 text-start text-[11px] leading-4 text-[#64748B]">
                      {exam.createdAt}
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex justify-center">
                        <ExamActionsMenu
                          exam={exam}
                          onViewDetails={onViewDetails}
                          onEdit={onEdit}
                          onPublish={onPublish}
                          onDelete={onDelete}
                        />
                      </div>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
