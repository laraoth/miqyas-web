import { useMemo, useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { QUESTIONS_DATA } from '../../question-bank/constants/questionBankData.js'
import {
  buildExamFromWizardForm,
  computeExamStats,
  EXAMS_DATA,
  examMatchesFilters,
} from '../constants/examsData.js'
import ExamDetailsDrawer from './ExamDetailsDrawer.jsx'
import ExamsFilters from './ExamsFilters.jsx'
import ExamsPageHeader from './ExamsPageHeader.jsx'
import ExamsStats from './ExamsStats.jsx'
import ExamsTable from './ExamsTable.jsx'
import DeleteExamConfirmModal from './modals/DeleteExamConfirmModal.jsx'
import ExamFormWizardModal from './modals/ExamFormWizardModal.jsx'
import PublishExamConfirmModal from './modals/PublishExamConfirmModal.jsx'

export default function ExamsView({ className }) {
  const [exams, setExams] = useState(EXAMS_DATA)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [competencyFilter, setCompetencyFilter] = useState('all')

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [editingExam, setEditingExam] = useState(null)
  const [publishingExam, setPublishingExam] = useState(null)
  const [deletingExam, setDeletingExam] = useState(null)
  const [detailsExam, setDetailsExam] = useState(null)

  const stats = useMemo(() => computeExamStats(exams, QUESTIONS_DATA), [exams])

  const filteredExams = useMemo(
    () =>
      exams.filter((exam) =>
        examMatchesFilters(
          exam,
          { searchQuery, statusFilter, categoryFilter, competencyFilter },
          QUESTIONS_DATA,
        ),
      ),
    [exams, searchQuery, statusFilter, categoryFilter, competencyFilter],
  )

  const handleCreateExam = (_exam, form) => {
    const newExam = buildExamFromWizardForm(form)
    setExams((current) => [newExam, ...current])
  }

  const handleEditExam = (exam, form) => {
    const updatedExam = buildExamFromWizardForm(form, exam)
    setExams((current) => current.map((item) => (item.id === exam.id ? updatedExam : item)))
    if (detailsExam?.id === exam.id) {
      setDetailsExam(updatedExam)
    }
  }

  const handlePublishExam = (exam) => {
    setExams((current) =>
      current.map((item) =>
        item.id === exam.id ? { ...item, status: 'published' } : item,
      ),
    )
    if (detailsExam?.id === exam.id) {
      setDetailsExam((current) => ({ ...current, status: 'published' }))
    }
  }

  const handleDeleteExam = (exam) => {
    setExams((current) => current.filter((item) => item.id !== exam.id))
    if (detailsExam?.id === exam.id) {
      setDetailsExam(null)
    }
  }

  return (
    <div className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <ExamsPageHeader onCreateExam={() => setIsCreateModalOpen(true)} />
      <ExamsStats stats={stats} />
      <ExamsFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        categoryFilter={categoryFilter}
        onCategoryFilterChange={setCategoryFilter}
        competencyFilter={competencyFilter}
        onCompetencyFilterChange={setCompetencyFilter}
      />
      <ExamsTable
        exams={filteredExams}
        questions={QUESTIONS_DATA}
        onViewDetails={setDetailsExam}
        onEdit={setEditingExam}
        onPublish={setPublishingExam}
        onDelete={setDeletingExam}
      />

      <ExamFormWizardModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateExam}
        mode="create"
      />

      <ExamFormWizardModal
        isOpen={Boolean(editingExam)}
        onClose={() => setEditingExam(null)}
        onSubmit={handleEditExam}
        exam={editingExam}
        mode="edit"
      />

      <PublishExamConfirmModal
        isOpen={Boolean(publishingExam)}
        onClose={() => setPublishingExam(null)}
        exam={publishingExam}
        onConfirm={handlePublishExam}
      />

      <DeleteExamConfirmModal
        isOpen={Boolean(deletingExam)}
        onClose={() => setDeletingExam(null)}
        exam={deletingExam}
        onConfirm={handleDeleteExam}
      />

      <ExamDetailsDrawer
        isOpen={Boolean(detailsExam)}
        onClose={() => setDetailsExam(null)}
        exam={detailsExam}
        questions={QUESTIONS_DATA}
      />
    </div>
  )
}
