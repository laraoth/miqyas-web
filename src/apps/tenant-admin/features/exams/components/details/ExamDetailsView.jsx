import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { cn } from '@/common/utils/cn.js'
import { useExamDetails } from '../../hooks/useExamDetails.js'
import ExamStatusBadge from '../ExamStatusBadge.jsx'
import { DownloadIcon } from '../icons.jsx'
import ArchiveExamConfirmModal from '../modals/ArchiveExamConfirmModal.jsx'
import DeleteExamConfirmModal from '../modals/DeleteExamConfirmModal.jsx'
import ExamFormModal from '../modals/ExamFormModal.jsx'
import PublishExamConfirmModal from '../modals/PublishExamConfirmModal.jsx'
import ExamOverviewTab, {
  ExamEligibilityPanel,
  ExamEnrollmentsPanel,
  ExamStructurePanel,
} from './ExamDetailsTabs.jsx'

const ALL_TABS = [
  { key: 'overview', label: 'التفاصيل' },
  { key: 'structure', label: 'الأقسام والـ Blueprints' },
  { key: 'enrollments', label: 'المسجلون' },
  { key: 'eligibility', label: 'شروط الأهلية' },
]

export default function ExamDetailsView({
  className,
  basePath = '/tenant-admin/exams',
  showEnrollments = true,
}) {
  const { examId } = useParams()
  const navigate = useNavigate()
  const tabs = ALL_TABS.filter((tab) => showEnrollments || tab.key !== 'enrollments')
  const [activeTab, setActiveTab] = useState('overview')
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [deletingExam, setDeletingExam] = useState(false)
  const [publishingExam, setPublishingExam] = useState(false)
  const [archivingExam, setArchivingExam] = useState(false)

  const {
    exam,
    isLoading,
    isSubmitting,
    isExporting,
    error,
    successMessage,
    updateExam,
    removeExam,
    publishExam,
    archiveExam,
    exportResults,
  } = useExamDetails(examId)

  const handleUpdate = async (form) => {
    await updateExam(form)
    setIsEditOpen(false)
  }

  const handleDelete = async () => {
    await removeExam()
    navigate(basePath)
  }

  const handlePublish = async () => {
    await publishExam()
    setPublishingExam(false)
  }

  const handleArchive = async () => {
    await archiveExam()
    setArchivingExam(false)
  }

  const handleExport = async () => {
    try {
      await exportResults(exam?.code)
    } catch {
      // Hook surfaces error.
    }
  }

  if (isLoading) {
    return (
      <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
        <p className="text-sm text-[#64748B]">جاري تحميل تفاصيل الامتحان...</p>
      </div>
    )
  }

  if (error && !exam) {
    return (
      <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
          {error}
        </div>
      </div>
    )
  }

  return (
    <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <div className="flex flex-col gap-2">
        <Link
          to={basePath}
          className="text-[12px] font-medium text-[#14B8A6] hover:text-[#0D9488]"
        >
          ← العودة إلى الامتحانات
        </Link>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-lg font-bold text-[#0A192F]">{exam.name}</h1>
              <ExamStatusBadge status={exam.status} />
            </div>
            <p className="text-[13px] text-[#64748B]">{exam.code}</p>
          </div>

          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={handleExport}
              disabled={isSubmitting || isExporting}
              className="inline-flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#334155] hover:bg-[#F8FAFC] disabled:opacity-60"
            >
              <DownloadIcon className="size-3" />
              <span>{isExporting ? 'جاري التصدير...' : 'تصدير النتائج'}</span>
            </button>
            <button
              type="button"
              onClick={() => setIsEditOpen(true)}
              disabled={isSubmitting}
              className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#334155] hover:bg-[#F8FAFC]"
            >
              تعديل
            </button>
            {exam.status === 'draft' ? (
              <button
                type="button"
                onClick={() => setPublishingExam(true)}
                disabled={isSubmitting}
                className="rounded-xl bg-[#14B8A6] px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-[#0D9488]"
              >
                نشر
              </button>
            ) : null}
            {exam.status === 'published' ? (
              <button
                type="button"
                onClick={() => setArchivingExam(true)}
                disabled={isSubmitting}
                className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#334155] hover:bg-[#F8FAFC]"
              >
                أرشفة
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => setDeletingExam(true)}
              disabled={isSubmitting}
              className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-1.5 text-[12px] font-semibold text-[#B91C1C] hover:bg-[#FEE2E2]"
            >
              حذف
            </button>
          </div>
        </div>
      </div>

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

      <div className="flex gap-1 overflow-x-auto border-b border-[#E2E8F0]">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              'shrink-0 px-3 py-2 text-[13px] font-semibold transition-colors',
              activeTab === tab.key
                ? 'border-b-2 border-[#14B8A6] text-[#14B8A6]'
                : 'text-[#64748B] hover:text-[#334155]',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-3">
        {activeTab === 'overview' ? <ExamOverviewTab exam={exam} /> : null}
        {activeTab === 'structure' ? <ExamStructurePanel examId={examId} /> : null}
        {activeTab === 'enrollments' && showEnrollments ? (
          <ExamEnrollmentsPanel examId={examId} />
        ) : null}
        {activeTab === 'eligibility' ? <ExamEligibilityPanel examId={examId} /> : null}
      </div>

      <ExamFormModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        onSubmit={handleUpdate}
        exam={exam}
        mode="edit"
        isSubmitting={isSubmitting}
      />

      <DeleteExamConfirmModal
        isOpen={deletingExam}
        onClose={() => setDeletingExam(false)}
        exam={exam}
        onConfirm={handleDelete}
        isSubmitting={isSubmitting}
      />

      <PublishExamConfirmModal
        isOpen={publishingExam}
        onClose={() => setPublishingExam(false)}
        exam={exam}
        onConfirm={handlePublish}
        isSubmitting={isSubmitting}
      />

      <ArchiveExamConfirmModal
        isOpen={archivingExam}
        onClose={() => setArchivingExam(false)}
        exam={exam}
        onConfirm={handleArchive}
        isSubmitting={isSubmitting}
      />
    </div>
  )
}
