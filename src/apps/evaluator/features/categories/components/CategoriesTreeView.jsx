import { useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { getChildCategories } from '../constants/categoriesData.js'
import CategoryActionsMenu from './CategoryActionsMenu.jsx'
import { ChevronDownIcon, FolderIcon } from './icons.jsx'

function QuestionCountBadge({ count }) {
  return (
    <span className="inline-flex min-w-4 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 text-[10px] font-medium leading-4 text-[#0A192F]">
      {count} سؤال
    </span>
  )
}

function TreeNode({
  category,
  categories,
  depth = 0,
  onViewDetails,
  onEdit,
  onDelete,
}) {
  const children = getChildCategories(categories, category.id)
  const hasChildren = children.length > 0
  const [expanded, setExpanded] = useState(true)

  return (
    <div className="flex flex-col">
      <div
        className={cn(
          'flex items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-white px-2.5 py-2 transition-colors hover:bg-[#F8FAFC]',
          depth > 0 && 'ms-4 border-s-2 border-s-[#14B8A6]/30',
        )}
        style={depth > 0 ? { marginInlineStart: `${depth * 20}px` } : undefined}
      >
        <div className="flex min-w-0 flex-1 items-center gap-1.5">
          {hasChildren ? (
            <button
              type="button"
              onClick={() => setExpanded((current) => !current)}
              className="inline-flex size-3.5 shrink-0 items-center justify-center rounded-md text-[#64748B] transition-colors hover:bg-[#F1F5F9]"
              aria-label={expanded ? 'طي الفئة' : 'توسيع الفئة'}
            >
              <ChevronDownIcon
                className={cn('transition-transform', expanded ? '' : '-rotate-90')}
              />
            </button>
          ) : (
            <span className="inline-flex size-3.5 shrink-0 items-center justify-center text-[#94A3B8]">
              <span className="size-1 rounded-full bg-[#CBD5E1]" aria-hidden="true" />
            </span>
          )}

          <span
            className={cn(
              'flex size-4 shrink-0 items-center justify-center rounded-lg',
              depth === 0 ? 'bg-[#EFF6FF] text-[#2563EB]' : 'bg-[#F0FDFA] text-[#14B8A6]',
            )}
          >
            <FolderIcon />
          </span>

          <button
            type="button"
            onClick={() => onViewDetails?.(category)}
            className="truncate text-start text-[13px] font-bold leading-5 text-[#0A192F] transition-colors hover:text-[#14B8A6]"
          >
            {category.name}
          </button>

          <QuestionCountBadge count={category.questionCount} />
        </div>

        <CategoryActionsMenu
          category={category}
          onViewDetails={onViewDetails}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </div>

      {hasChildren && expanded ? (
        <div className="mt-1 flex flex-col gap-1">
          {children.map((child) => (
            <TreeNode
              key={child.id}
              category={child}
              categories={categories}
              depth={depth + 1}
              onViewDetails={onViewDetails}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}

export default function CategoriesTreeView({
  categories,
  onViewDetails,
  onEdit,
  onDelete,
  className,
}) {
  const roots = getChildCategories(categories, null)

  return (
    <div
      dir="rtl"
      className={cn(
        'rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <div className="mb-2 flex items-center justify-between border-b border-[#E2E8F0] pb-2">
        <h3 className="text-[13px] font-bold leading-5 text-[#0A192F]">هيكل الفئات</h3>
        <span className="text-[11px] leading-4 text-[#64748B]">
          {roots.length} فئات رئيسية
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        {roots.map((category) => (
          <TreeNode
            key={category.id}
            category={category}
            categories={categories}
            onViewDetails={onViewDetails}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  )
}
