import { QuestionsView } from '@/apps/tenant-admin/features/questions/index.js'

/**
 * Question Bank is a shared capability (`questions.manage`) for Tenant Admin
 * and Technical Evaluator — reuse the same API-backed view.
 */
export default function QuestionBankPage() {
  return <QuestionsView />
}
