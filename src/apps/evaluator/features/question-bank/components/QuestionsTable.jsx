import { cn } from '@/common/utils/cn.js'
import {
  getCategoryName,
  getCompetencyName,
} from '../constants/questionBankData.js'
import DifficultyBadge from './DifficultyBadge.jsx'
import QuestionActionsMenu from './QuestionActionsMenu.jsx'
import QuestionStatusBadge from './QuestionStatusBadge.jsx'
import QuestionTypeBadge from './QuestionTypeBadge.jsx'

const COLUMNS = [
  { key: 'text', label: 'نص السؤال' },
  { key: 'type', label: 'النوع' },
  { key: 'category', label: 'الفئة' },
  { key: 'competency', label: 'الكفاءة' },
  { key: 'difficulty', label: 'مستوى الصعوبة' },
  { key: 'status', label: 'الحالة' },
  { key: 'actions', label: 'الإجراءات', className: 'text-center' },
]

export default function QuestionsTable({
  questions,
  onViewDetails,
  onEdit,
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
            {questions.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-6 text-center">
                  <p className="text-[13px] leading-5 text-[#94A3B8]">
                    لا توجد أسئلة مطابقة للبحث أو الفلاتر الحالية.
                  </p>
                </td>
              </tr>
            ) : (
              questions.map((question) => (
                <tr key={question.id} className="border-t border-[#E2E8F0]">
                  <td className="max-w-[280px] px-3 py-2">
                    <button
                      type="button"
                      onClick={() => onViewDetails?.(question)}
                      className="line-clamp-2 text-start text-[13px] font-bold leading-5 text-[#0A192F] transition-colors hover:text-[#14B8A6]"
                    >
                      {question.text}
                    </button>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <QuestionTypeBadge type={question.type} />
                  </td>
                  <td className="px-3 py-2 text-start text-[11px] leading-4 text-[#64748B]">
                    {getCategoryName(question.categoryId)}
                  </td>
                  <td className="px-3 py-2 text-start text-[11px] leading-4 text-[#64748B]">
                    {getCompetencyName(question.competencyId)}
                  </td>
                  <td className="px-3 py-2 text-start">
                    <DifficultyBadge difficulty={question.difficulty} />
                  </td>
                  <td className="px-3 py-2 text-start">
                    <QuestionStatusBadge status={question.status} />
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex justify-center">
                      <QuestionActionsMenu
                        question={question}
                        onViewDetails={onViewDetails}
                        onEdit={onEdit}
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
