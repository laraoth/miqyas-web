import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cn } from '@/common/utils/cn.js'
import { useExams } from '../hooks/useExams.js'
import ExamsFilters from './ExamsFilters.jsx'
import ExamsPageHeader from './ExamsPageHeader.jsx'
import ExamsStats from './ExamsStats.jsx'
import ExamsTable from './ExamsTable.jsx'
import ArchiveExamConfirmModal from './modals/ArchiveExamConfirmModal.jsx'
import DeleteExamConfirmModal from './modals/DeleteExamConfirmModal.jsx'
import ExamFormModal from './modals/ExamFormModal.jsx'
import PublishExamConfirmModal from './modals/PublishExamConfirmModal.jsx'

export default function ExamsView({
  className,
  basePath = '/tenant-admin/exams',
}) {
  const navigate = useNavigate()
  const {
    exams,
    stats,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    createExam,
    updateExam,
    removeExam,
    publishExam,
    archiveExam,
  } = useExams()

  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [editingExam, setEditingExam] = useState(null)
  const [deletingExam, setDeletingExam] = useState(null)
  const [publishingExam, setPublishingExam] = useState(null)
  const [archivingExam, setArchivingExam] = useState(null)

  const handleCreate = async (form) => {
    const created = await createExam(form)
    setIsCreateOpen(false)
    if (created?.id) navigate(`${basePath}/${created.id}`)
  }

  const handleUpdate = async (form) => {
    await updateExam(editingExam.id, form)
    setEditingExam(null)
  }

  const handleDelete = async (exam) => {
    await removeExam(exam.id)
    setDeletingExam(null)
  }

  const handlePublish = async (exam) => {
    await publishExam(exam.id)
    setPublishingExam(null)
  }

  const handleArchive = async (exam) => {
    await archiveExam(exam.id)
    setArchivingExam(null)
  }

  if (isLoading) {
    return (
      <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
        <ExamsPageHeader onCreateExam={() => setIsCreateOpen(true)} />
        <p className="text-sm text-[#64748B]">جاري تحميل الامتحانات...</p>
      </div>
    )
  }

  return (
    <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <ExamsPageHeader onCreateExam={() => setIsCreateOpen(true)} />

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

      <ExamsStats stats={stats} />
      <ExamsFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />
      <ExamsTable
        exams={exams}
        basePath={basePath}
        isSubmitting={isSubmitting}
        onEdit={setEditingExam}
        onPublish={setPublishingExam}
        onArchive={setArchivingExam}
        onDelete={setDeletingExam}
      />

      <ExamFormModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSubmit={handleCreate}
        isSubmitting={isSubmitting}
      />

      <ExamFormModal
        isOpen={Boolean(editingExam)}
        onClose={() => setEditingExam(null)}
        onSubmit={handleUpdate}
        exam={editingExam}
        mode="edit"
        isSubmitting={isSubmitting}
      />

      <DeleteExamConfirmModal
        isOpen={Boolean(deletingExam)}
        onClose={() => setDeletingExam(null)}
        exam={deletingExam}
        onConfirm={handleDelete}
        isSubmitting={isSubmitting}
      />

      <PublishExamConfirmModal
        isOpen={Boolean(publishingExam)}
        onClose={() => setPublishingExam(null)}
        exam={publishingExam}
        onConfirm={handlePublish}
        isSubmitting={isSubmitting}
      />

      <ArchiveExamConfirmModal
        isOpen={Boolean(archivingExam)}
        onClose={() => setArchivingExam(null)}
        exam={archivingExam}
        onConfirm={handleArchive}
        isSubmitting={isSubmitting}
      />
    </div>
  )
}
