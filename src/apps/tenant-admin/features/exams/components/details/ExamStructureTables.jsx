import { cn } from '@/common/utils/cn.js'

const SECTION_COLUMNS = [
  { key: 'sequence', label: '#', className: 'text-center' },
  { key: 'name', label: 'اسم القسم' },
  { key: 'code', label: 'الكود' },
  { key: 'questions', label: 'عدد الأسئلة', className: 'text-center' },
  { key: 'time', label: 'الوقت', className: 'text-center' },
]

const BLUEPRINT_COLUMNS = [
  { key: 'section', label: 'القسم' },
  { key: 'competency', label: 'الكفاءة' },
  { key: 'questions', label: 'الأسئلة (min–max)', className: 'text-center' },
  { key: 'weight', label: 'الوزن %', className: 'text-center' },
]

export function ExamSectionsTable({ sections, className }) {
  return (
    <div
      dir="rtl"
      className={cn(
        'rounded-2xl border border-[#E2E8F0] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse">
          <thead>
            <tr className="bg-[#F8FAFC]">
              {SECTION_COLUMNS.map((column) => (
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
            {sections.length === 0 ? (
              <tr>
                <td colSpan={SECTION_COLUMNS.length} className="px-3 py-6 text-center text-sm text-[#94A3B8]">
                  لا توجد أقسام بعد. أضف قسماً واحداً على الأقل.
                </td>
              </tr>
            ) : (
              sections.map((section) => (
                <tr key={section.id} className="border-t border-[#E2E8F0]">
                  <td className="px-3 py-2 text-center text-[13px] font-bold text-[#0A192F]">
                    {section.sequence}
                  </td>
                  <td className="px-3 py-2 text-[13px] font-semibold text-[#0A192F]">
                    {section.name}
                  </td>
                  <td className="px-3 py-2 text-[12px] text-[#64748B]" dir="ltr">
                    {section.code || '—'}
                  </td>
                  <td className="px-3 py-2 text-center text-[12px] font-medium text-[#0A192F]">
                    {section.questionsInSection}
                  </td>
                  <td className="px-3 py-2 text-center text-[12px] text-[#64748B]">
                    {section.timeLimitMinutes == null ? '—' : `${section.timeLimitMinutes} د`}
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

export function ExamBlueprintsTable({
  blueprints,
  getSectionName,
  getCompetencyName,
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
        <table className="w-full min-w-[640px] border-collapse">
          <thead>
            <tr className="bg-[#F8FAFC]">
              {BLUEPRINT_COLUMNS.map((column) => (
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
            {blueprints.length === 0 ? (
              <tr>
                <td
                  colSpan={BLUEPRINT_COLUMNS.length}
                  className="px-3 py-6 text-center text-sm text-[#94A3B8]"
                >
                  لا توجد Blueprints بعد. أضف واحدةً بعد إنشاء القسم.
                </td>
              </tr>
            ) : (
              blueprints.map((blueprint) => (
                <tr key={blueprint.id} className="border-t border-[#E2E8F0]">
                  <td className="px-3 py-2 text-[12px] font-medium text-[#334155]">
                    {getSectionName?.(blueprint.sectionId) || blueprint.sectionId}
                  </td>
                  <td className="px-3 py-2 text-[12px] text-[#64748B]">
                    {getCompetencyName?.(blueprint.competencyId) || blueprint.competencyId}
                  </td>
                  <td className="px-3 py-2 text-center text-[12px] font-medium text-[#0A192F]">
                    {blueprint.minQuestionsCount}–{blueprint.maxQuestionsCount}
                  </td>
                  <td className="px-3 py-2 text-center text-[12px] font-medium text-[#0A192F]">
                    {blueprint.minWeightPercentage}–{blueprint.maxWeightPercentage}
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
