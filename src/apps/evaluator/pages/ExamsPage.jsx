import { ExamsView } from '@/apps/tenant-admin/features/exams/index.js'

/**
 * Exams are shared (`exams.manage` / `exams.publish`) for Tenant Admin and Evaluator.
 * Enrollments stay on Tenant Admin only (Evaluator gets 403).
 */
export default function ExamsPage() {
  return <ExamsView basePath="/evaluator/exams" />
}
