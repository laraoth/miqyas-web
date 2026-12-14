import { cn } from '@/common/utils/cn.js'
import { UsersGroupIcon } from './icons.jsx'

function CohortStatusBadge({ status }) {
  if (status === 'active') {
    return (
      <span className="inline-flex rounded-lg bg-[#EFF6FF] px-2 py-[5px] text-[10px] font-bold leading-4 text-[#1D4ED8]">
        نشط
      </span>
    )
  }

  return (
    <span className="inline-flex rounded-lg bg-[#F1F5F9] px-2 py-[5px] text-[11px] font-bold leading-4 text-[#64748B]">
      غير مفعل
    </span>
  )
}

export default function UserCohortsTable({ cohorts, className }) {
  return (
    <section
      dir="rtl"
      className={cn(
        'overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <div className="border-b border-[#E2E8F0] px-3 py-2">
        <h2 className="text-start text-sm font-bold leading-5 text-[#0F172A]">
          عضويات المجموعات (Cohorts)
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse">
          <thead>
            <tr className="bg-[#F8FAFC]">
              <th className="px-3 py-2 text-start text-[11px] font-bold leading-4 text-[#64748B]">
                اسم المجموعة
              </th>
              <th className="px-3 py-2 text-center text-[11px] font-bold leading-4 text-[#64748B]">
                الأعضاء
              </th>
              <th className="px-3 py-2 text-center text-[11px] font-bold leading-4 text-[#64748B]">
                التقييمات المعينة
              </th>
              <th className="px-3 py-2 text-center text-[11px] font-bold leading-4 text-[#64748B]">
                الحالة
              </th>
            </tr>
          </thead>
          <tbody>
            {cohorts.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-3 py-6 text-center text-sm text-[#64748B]">
                  لا توجد مجموعات مرتبطة بهذا المستخدم.
                </td>
              </tr>
            ) : (
              cohorts.map((cohort) => (
              <tr key={cohort.id} className="border-t border-[#F1F5F9]">
                <td className="px-3 py-2">
                  <div className="flex items-center justify-start gap-1.5">
                    <div
                      className={cn(
                        'flex size-4 shrink-0 items-center justify-center rounded-lg',
                        cohort.iconBg,
                      )}
                    >
                      <UsersGroupIcon className={cohort.iconColor} />
                    </div>
                    <span className="text-[13px] font-semibold leading-5 text-[#0F172A]">
                      {cohort.name}
                    </span>
                  </div>
                </td>
                <td className="px-3 py-2 text-center text-[13px] leading-5 text-[#475569]">
                  {cohort.members}
                </td>
                <td className="px-3 py-2 text-center text-[11px] leading-5 text-[#475569]">
                  {cohort.assessments}
                </td>
                <td className="px-3 py-2 text-center">
                  <CohortStatusBadge status={cohort.status} />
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
