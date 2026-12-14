import { useMemo, useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import {
  CATEGORIES_DATA,
  computeCategoryStats,
  createCategoryId,
  getDescendantIds,
  getTodayLabel,
} from '../constants/categoriesData.js'
import CategoriesPageHeader from './CategoriesPageHeader.jsx'
import CategoriesStats from './CategoriesStats.jsx'
import CategoriesTable from './CategoriesTable.jsx'
import CategoriesTreeView from './CategoriesTreeView.jsx'
import CategoriesViewSwitcher from './CategoriesViewSwitcher.jsx'
import CategoryDetailsDrawer from './CategoryDetailsDrawer.jsx'
import CategoryFormModal from './modals/CategoryFormModal.jsx'
import DeleteCategoryConfirmModal from './modals/DeleteCategoryConfirmModal.jsx'

function buildCategoryFromForm(form, existingCategory = null) {
  return {
    id: existingCategory?.id ?? createCategoryId(form.name),
    name: form.name,
    description: form.description,
    parentId: form.parentId,
    questionCount: existingCategory?.questionCount ?? 0,
    createdAt: existingCategory?.createdAt ?? getTodayLabel(),
  }
}

export default function CategoriesView({ className }) {
  const [categories, setCategories] = useState(CATEGORIES_DATA)
  const [view, setView] = useState('tree')

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [deletingCategory, setDeletingCategory] = useState(null)
  const [detailsCategory, setDetailsCategory] = useState(null)

  const stats = useMemo(() => computeCategoryStats(categories), [categories])

  const handleCreateCategory = (_category, form) => {
    const newCategory = buildCategoryFromForm(form)
    setCategories((current) => [newCategory, ...current])
  }

  const handleEditCategory = (category, form) => {
    const updatedCategory = buildCategoryFromForm(form, category)
    setCategories((current) =>
      current.map((item) => (item.id === category.id ? updatedCategory : item)),
    )
    if (detailsCategory?.id === category.id) {
      setDetailsCategory(updatedCategory)
    }
  }

  const handleDeleteCategory = (category) => {
    const removeIds = new Set([category.id, ...getDescendantIds(categories, category.id)])
    setCategories((current) => current.filter((item) => !removeIds.has(item.id)))
    if (detailsCategory && removeIds.has(detailsCategory.id)) {
      setDetailsCategory(null)
    }
  }

  return (
    <div className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <CategoriesPageHeader onCreateCategory={() => setIsCreateModalOpen(true)} />
      <CategoriesStats stats={stats} />

      <div className="flex items-center justify-start">
        <CategoriesViewSwitcher view={view} onChange={setView} />
      </div>

      {view === 'tree' ? (
        <CategoriesTreeView
          categories={categories}
          onViewDetails={setDetailsCategory}
          onEdit={setEditingCategory}
          onDelete={setDeletingCategory}
        />
      ) : (
        <CategoriesTable
          categories={categories}
          onViewDetails={setDetailsCategory}
          onEdit={setEditingCategory}
          onDelete={setDeletingCategory}
        />
      )}

      <CategoryFormModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateCategory}
        categories={categories}
        mode="create"
      />

      <CategoryFormModal
        isOpen={Boolean(editingCategory)}
        onClose={() => setEditingCategory(null)}
        onSubmit={handleEditCategory}
        category={editingCategory}
        categories={categories}
        mode="edit"
      />

      <DeleteCategoryConfirmModal
        isOpen={Boolean(deletingCategory)}
        onClose={() => setDeletingCategory(null)}
        category={deletingCategory}
        categories={categories}
        onConfirm={handleDeleteCategory}
      />

      <CategoryDetailsDrawer
        isOpen={Boolean(detailsCategory)}
        onClose={() => setDetailsCategory(null)}
        category={detailsCategory}
        categories={categories}
      />
    </div>
  )
}
