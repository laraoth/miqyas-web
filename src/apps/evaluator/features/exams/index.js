export { default as ExamsView } from './components/ExamsView.jsx'

// Live API-backed exams (shared with Tenant Admin; enrollments excluded in Evaluator pages).
export {
  ExamsView as ApiExamsView,
  ExamDetailsView as ApiExamDetailsView,
} from '@/apps/tenant-admin/features/exams/index.js'

