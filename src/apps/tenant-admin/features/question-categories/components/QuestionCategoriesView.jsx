import { useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { useQuestionCategories } from '../hooks/useQuestionCategories.js'
import CategoryDetailsDrawer from './CategoryDetailsDrawer.jsx'
import QuestionCategoriesFilters from './QuestionCategoriesFilters.jsx'
import QuestionCategoriesPageHeader from './QuestionCategoriesPageHeader.jsx'
import QuestionCategoriesStats from './QuestionCategoriesStats.jsx'
import QuestionCategoriesTable from './QuestionCategoriesTable.jsx'
import CategoryFormModal from './modals/CategoryFormModal.jsx'
import DeleteCategoryConfirmModal from './modals/DeleteCategoryConfirmModal.jsx'
import MoveCategoryModal from './modals/MoveCategoryModal.jsx'

export default function QuestionCategoriesView({ className }) {
  const {
    categories,
    allCategories,
    stats,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    createCategory,
    moveCategory,
    deleteCategory,
  } = useQuestionCategories()

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [movingCategory, setMovingCategory] = useState(null)
  const [deletingCategory, setDeletingCategory] = useState(null)
  const [detailsCategory, setDetailsCategory] = useState(null)

  const handleDeleteCategory = async (category) => {
    try {
      await deleteCategory(category)
      setDeletingCategory(null)
      if (detailsCategory?.id === category.id) {
        setDetailsCategory(null)
      }
    } catch {
      // Error handled by hook.
    }
  }

  const handleMoveCategory = async (category, form) => {
    try {
      await moveCategory(category, form)
      setMovingCategory(null)
      if (detailsCategory?.id === category.id) {
        const updated = allCategories.find((item) => item.id === category.id)
        if (updated) setDetailsCategory(updated)
      }
    } catch {
      // Error handled by hook.
    }
  }

  if (isLoading) {
    return (
      <div className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
        <QuestionCategoriesPageHeader onCreateCategory={() => setIsCreateModalOpen(true)} />
        <p className="text-sm text-[#64748B]">جاري تحميل تصنيفات الأسئلة...</p>
      </div>
    )
  }

  return (
    <div className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <QuestionCategoriesPageHeader onCreateCategory={() => setIsCreateModalOpen(true)} />

      {error ? (
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
          {error}
        </div>
      ) : null}

      {successMessage ? (
        <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-2 text-sm text-[#15803D]">
          {successMessage}
        </div>
      ) : null}

      <QuestionCategoriesStats stats={stats} />
      <QuestionCategoriesFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />
      <QuestionCategoriesTable
        categories={categories}
        isSubmitting={isSubmitting}
        onViewDetails={setDetailsCategory}
        onMove={setMovingCategory}
        onDelete={setDeletingCategory}
      />

      <CategoryFormModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={createCategory}
        categories={allCategories}
        isSubmitting={isSubmitting}
      />

      <MoveCategoryModal
        isOpen={Boolean(movingCategory)}
        onClose={() => setMovingCategory(null)}
        category={movingCategory}
        categories={allCategories}
        onSubmit={handleMoveCategory}
        isSubmitting={isSubmitting}
      />

      <DeleteCategoryConfirmModal
        isOpen={Boolean(deletingCategory)}
        onClose={() => setDeletingCategory(null)}
        category={deletingCategory}
        onConfirm={handleDeleteCategory}
        isSubmitting={isSubmitting}
      />

      <CategoryDetailsDrawer
        isOpen={Boolean(detailsCategory)}
        onClose={() => setDetailsCategory(null)}
        category={detailsCategory}
        categories={allCategories}
      />
    </div>
  )
}
