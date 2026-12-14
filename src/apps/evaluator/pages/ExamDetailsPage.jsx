import { ExamDetailsView } from '@/apps/tenant-admin/features/exams/index.js'

export default function ExamDetailsPage() {
  return (
    <ExamDetailsView
      basePath="/evaluator/exams"
      showEnrollments={false}
    />
  )
}
