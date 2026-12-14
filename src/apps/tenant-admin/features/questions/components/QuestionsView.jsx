import { useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { useQuestions } from '../hooks/useQuestions.js'
import QuestionDetailsDrawer from './QuestionDetailsDrawer.jsx'
import QuestionsFilters from './QuestionsFilters.jsx'
import QuestionsPageHeader from './QuestionsPageHeader.jsx'
import QuestionsPagination from './QuestionsPagination.jsx'
import QuestionsStats from './QuestionsStats.jsx'
import QuestionsTable from './QuestionsTable.jsx'
import ApproveVersionConfirmModal from './modals/ApproveVersionConfirmModal.jsx'
import BulkImportModal from './modals/BulkImportModal.jsx'
import DeleteQuestionConfirmModal from './modals/DeleteQuestionConfirmModal.jsx'
import LinkCompetencyModal from './modals/LinkCompetencyModal.jsx'
import PsychometricsModal from './modals/PsychometricsModal.jsx'
import QuestionFormModal from './modals/QuestionFormModal.jsx'

export default function QuestionsView({ className }) {
  const {
    questions,
    categories,
    competencies,
    categoryFilterOptions,
    getCategoryName,
    getCompetencyName,
    stats,
    pagination,
    setPage,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    typeFilter,
    setTypeFilter,
    difficultyFilter,
    setDifficultyFilter,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    bulkImportResult,
    createQuestion,
    updateQuestion,
    deleteQuestion,
    linkCompetency,
    loadQuestionCompetencies,
    approveVersion,
    setPsychometrics,
    bulkImportQuestions,
  } = useQuestions()

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isBulkImportOpen, setIsBulkImportOpen] = useState(false)
  const [editingQuestion, setEditingQuestion] = useState(null)
  const [deletingQuestion, setDeletingQuestion] = useState(null)
  const [linkingQuestion, setLinkingQuestion] = useState(null)
  const [approvingQuestion, setApprovingQuestion] = useState(null)
  const [psychometricsQuestion, setPsychometricsQuestion] = useState(null)
  const [detailsQuestion, setDetailsQuestion] = useState(null)

  const handleCreateQuestion = async (_question, form) => {
    await createQuestion(form)
  }

  const handleUpdateQuestion = async (question, form) => {
    await updateQuestion(question, form)
    setEditingQuestion(null)
    if (detailsQuestion?.id === question.id) {
      setDetailsQuestion(null)
    }
  }

  const handleDeleteQuestion = async (question) => {
    try {
      await deleteQuestion(question)
      setDeletingQuestion(null)
      if (detailsQuestion?.id === question.id) {
        setDetailsQuestion(null)
      }
    } catch {
      // Error handled by hook.
    }
  }

  const handleApproveVersion = async (question) => {
    try {
      await approveVersion(question)
      setApprovingQuestion(null)
    } catch {
      setApprovingQuestion(null)
    }
  }

  if (isLoading) {
    return (
      <div className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
        <QuestionsPageHeader
          onCreateQuestion={() => setIsCreateModalOpen(true)}
          onBulkImport={() => setIsBulkImportOpen(true)}
        />
        <p className="text-sm text-[#64748B]">جاري تحميل الأسئلة...</p>
      </div>
    )
  }

  return (
    <div className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <QuestionsPageHeader
        onCreateQuestion={() => setIsCreateModalOpen(true)}
        onBulkImport={() => setIsBulkImportOpen(true)}
      />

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

      <QuestionsStats stats={stats} />
      <QuestionsFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categoryFilter={categoryFilter}
        onCategoryFilterChange={setCategoryFilter}
        categoryFilterOptions={categoryFilterOptions}
        typeFilter={typeFilter}
        onTypeFilterChange={setTypeFilter}
        difficultyFilter={difficultyFilter}
        onDifficultyFilterChange={setDifficultyFilter}
      />
      <QuestionsTable
        questions={questions}
        getCategoryName={getCategoryName}
        isSubmitting={isSubmitting}
        onViewDetails={setDetailsQuestion}
        onEdit={setEditingQuestion}
        onLinkCompetency={setLinkingQuestion}
        onApproveVersion={setApprovingQuestion}
        onPsychometrics={setPsychometricsQuestion}
        onDelete={setDeletingQuestion}
      />
      <QuestionsPagination
        currentPage={pagination.currentPage}
        totalPages={pagination.lastPage}
        total={pagination.total}
        pageSize={questions.length}
        onPageChange={setPage}
      />

      <QuestionFormModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateQuestion}
        categories={categories}
        isSubmitting={isSubmitting}
        mode="create"
      />

      <QuestionFormModal
        isOpen={Boolean(editingQuestion)}
        onClose={() => setEditingQuestion(null)}
        onSubmit={handleUpdateQuestion}
        question={editingQuestion}
        categories={categories}
        isSubmitting={isSubmitting}
        mode="edit"
      />

      <LinkCompetencyModal
        isOpen={Boolean(linkingQuestion)}
        onClose={() => setLinkingQuestion(null)}
        onSubmit={linkCompetency}
        question={linkingQuestion}
        competencies={competencies}
        isSubmitting={isSubmitting}
      />

      <ApproveVersionConfirmModal
        isOpen={Boolean(approvingQuestion)}
        onClose={() => setApprovingQuestion(null)}
        question={approvingQuestion}
        onConfirm={handleApproveVersion}
        isSubmitting={isSubmitting}
      />

      <PsychometricsModal
        isOpen={Boolean(psychometricsQuestion)}
        onClose={() => setPsychometricsQuestion(null)}
        onSubmit={setPsychometrics}
        question={psychometricsQuestion}
        isSubmitting={isSubmitting}
      />

      <BulkImportModal
        isOpen={isBulkImportOpen}
        onClose={() => setIsBulkImportOpen(false)}
        onSubmit={bulkImportQuestions}
        isSubmitting={isSubmitting}
        lastResult={bulkImportResult}
        categories={categories}
      />

      <DeleteQuestionConfirmModal
        isOpen={Boolean(deletingQuestion)}
        onClose={() => setDeletingQuestion(null)}
        question={deletingQuestion}
        onConfirm={handleDeleteQuestion}
        isSubmitting={isSubmitting}
      />

      <QuestionDetailsDrawer
        isOpen={Boolean(detailsQuestion)}
        onClose={() => setDetailsQuestion(null)}
        question={detailsQuestion}
        getCategoryName={getCategoryName}
        getCompetencyName={getCompetencyName}
        loadQuestionCompetencies={loadQuestionCompetencies}
      />
    </div>
  )
}
