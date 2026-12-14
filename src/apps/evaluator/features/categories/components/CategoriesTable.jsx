import { cn } from '@/common/utils/cn.js'
import { getParentName } from '../constants/categoriesData.js'
import CategoryActionsMenu from './CategoryActionsMenu.jsx'

const COLUMNS = [
  { key: 'name', label: 'اسم الفئة' },
  { key: 'parent', label: 'الفئة الأب' },
  { key: 'questions', label: 'عدد الأسئلة', className: 'text-center' },
  { key: 'createdAt', label: 'تاريخ الإنشاء' },
  { key: 'actions', label: 'الإجراءات', className: 'text-center' },
]

export default function CategoriesTable({
  categories,
  onViewDetails,
  onEdit,
  onDelete,
  className,
}) {
  const sortedCategories = [...categories].sort((a, b) => {
    if (a.parentId === b.parentId) {
      return a.name.localeCompare(b.name, 'ar')
    }

    if (!a.parentId) return -1
    if (!b.parentId) return 1
    return a.parentId.localeCompare(b.parentId)
  })

  return (
    <div
      dir="rtl"
      className={cn(
        'rounded-2xl border border-[#E2E8F0] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse">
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
            {sortedCategories.map((category) => (
              <tr key={category.id} className="border-t border-[#E2E8F0]">
                <td className="px-3 py-2">
                  <button
                    type="button"
                    onClick={() => onViewDetails?.(category)}
                    className="text-start text-[13px] font-bold leading-5 text-[#0A192F] transition-colors hover:text-[#14B8A6]"
                  >
                    {category.name}
                  </button>
                </td>
                <td className="px-3 py-2 text-start text-[11px] leading-4 text-[#64748B]">
                  {getParentName(categories, category.parentId)}
                </td>
                <td className="px-3 py-2 text-center">
                  <span className="inline-flex min-w-4 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 text-[11px] font-medium leading-4 text-[#0A192F]">
                    {category.questionCount}
                  </span>
                </td>
                <td className="px-3 py-2 text-start">
                  <span className="text-[11px] leading-4 text-[#64748B]">
                    {category.createdAt}
                  </span>
                </td>
                <td className="px-3 py-2">
                  <div className="flex justify-center">
                    <CategoryActionsMenu
                      category={category}
                      onViewDetails={onViewDetails}
                      onEdit={onEdit}
                      onDelete={onDelete}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
