import { cn } from '@/common/utils/cn.js'
import DifficultyBadge from './DifficultyBadge.jsx'
import QuestionActionsMenu from './QuestionActionsMenu.jsx'
import QuestionTypeBadge from './QuestionTypeBadge.jsx'

const COLUMNS = [
  { key: 'text', label: 'نص السؤال' },
  { key: 'type', label: 'النوع' },
  { key: 'category', label: 'التصنيف' },
  { key: 'difficulty', label: 'مستوى الصعوبة' },
  { key: 'usage', label: 'عدد الاستخدامات', className: 'text-center' },
  { key: 'actions', label: 'الإجراءات', className: 'text-center' },
]

export default function QuestionsTable({
  questions,
  getCategoryName,
  isSubmitting = false,
  onViewDetails,
  onEdit,
  onLinkCompetency,
  onApproveVersion,
  onPsychometrics,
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
                  <td className="max-w-[300px] px-3 py-2">
                    <button
                      type="button"
                      onClick={() => onViewDetails?.(question)}
                      className="flex flex-col items-start text-start transition-colors hover:text-[#14B8A6]"
                    >
                      <span className="line-clamp-2 text-[13px] font-bold leading-5 text-[#0A192F]">
                        {question.questionText}
                      </span>
                      {question.title && question.title !== question.questionText ? (
                        <span className="mt-0.5 text-[10px] leading-4 text-[#94A3B8]">
                          {question.title}
                        </span>
                      ) : null}
                      {question.isApproved && !question.hasPsychometrics ? (
                        <span className="mt-0.5 text-[10px] font-semibold text-[#B45309]">
                          يحتاج تفعيل القياس النفسي
                        </span>
                      ) : question.isCalibrated || question.hasPsychometrics ? (
                        <span className="mt-0.5 text-[10px] font-semibold text-[#0D9488]">
                          القياس النفسي مفعّل
                        </span>
                      ) : null}
                    </button>
                  </td>
                  <td className="px-3 py-2 text-start">
                    <QuestionTypeBadge type={question.type} />
                  </td>
                  <td className="px-3 py-2 text-start text-[11px] leading-4 text-[#64748B]">
                    {getCategoryName(question.categoryId)}
                  </td>
                  <td className="px-3 py-2 text-start">
                    <DifficultyBadge level={question.difficultyLevel} />
                  </td>
                  <td className="px-3 py-2 text-center">
                    <span className="inline-flex min-w-4 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 text-[11px] font-medium leading-4 text-[#0A192F]">
                      {question.usageCount}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex justify-center">
                      <QuestionActionsMenu
                        question={question}
                        disabled={isSubmitting}
                        onViewDetails={onViewDetails}
                        onEdit={onEdit}
                        onLinkCompetency={onLinkCompetency}
                        onApproveVersion={onApproveVersion}
                        onPsychometrics={onPsychometrics}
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
