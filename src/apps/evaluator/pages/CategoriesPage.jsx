import { QuestionCategoriesView } from '@/apps/tenant-admin/features/question-categories/index.js'

/**
 * Categories are shared (`categories.manage`) for Tenant Admin and Technical Evaluator.
 */
export default function CategoriesPage() {
  return <QuestionCategoriesView />
}
