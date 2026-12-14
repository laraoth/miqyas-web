import { cn } from '@/common/utils/cn.js'
import EnrollmentStatusBadge from '../EnrollmentStatusBadge.jsx'
import { TrashIcon } from '../icons.jsx'

const COLUMNS = [
  { key: 'candidate', label: 'المتقدم' },
  { key: 'status', label: 'حالة التسجيل' },
  { key: 'used', label: 'المحاولات المستخدمة', className: 'text-center' },
  { key: 'remaining', label: 'المحاولات المتبقية', className: 'text-center' },
  { key: 'date', label: 'تاريخ التسجيل' },
  { key: 'actions', label: 'الإجراءات', className: 'text-center' },
]

export default function ExamEnrollmentsTable({
  enrollments,
  isSubmitting = false,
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
        <table className="w-full min-w-[760px] border-collapse">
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
            {enrollments.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center text-sm text-[#94A3B8]">
                  لا يوجد مسجلون في هذا الامتحان حالياً.
                </td>
              </tr>
            ) : (
              enrollments.map((enrollment) => (
                <tr key={enrollment.id} className="border-t border-[#E2E8F0]">
                  <td className="px-3 py-2">
                    <div className="flex flex-col">
                      <span className="text-[13px] font-bold text-[#0A192F]">
                        {enrollment.candidateName}
                      </span>
                      {enrollment.candidateEmail ? (
                        <span className="text-[10px] text-[#94A3B8]">{enrollment.candidateEmail}</span>
                      ) : (
                        <span className="text-[10px] text-[#94A3B8]">
                          {enrollment.candidateUserId}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <EnrollmentStatusBadge status={enrollment.status} />
                  </td>
                  <td className="px-3 py-2 text-center text-[12px] font-medium text-[#0A192F]">
                    {enrollment.attemptsUsed}
                  </td>
                  <td className="px-3 py-2 text-center text-[12px] font-medium text-[#0A192F]">
                    {enrollment.attemptsRemaining}
                  </td>
                  <td className="px-3 py-2 text-[12px] text-[#64748B]">{enrollment.enrollmentDate}</td>
                  <td className="px-3 py-2">
                    <div className="flex justify-center">
                      <button
                        type="button"
                        disabled={isSubmitting}
                        onClick={() => onDelete?.(enrollment)}
                        className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-[#EF4444] transition-colors hover:bg-[#FFF1F2] disabled:opacity-50"
                      >
                        <TrashIcon className="size-3" />
                        حذف
                      </button>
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
