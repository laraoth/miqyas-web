import { useMemo, useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import {
  QUESTIONS_DATA,
  computeQuestionStats,
  createQuestionId,
  getTodayLabel,
} from '../constants/questionBankData.js'
import QuestionBankFilters from './QuestionBankFilters.jsx'
import QuestionBankPageHeader from './QuestionBankPageHeader.jsx'
import QuestionBankStats from './QuestionBankStats.jsx'
import QuestionBankTabs from './QuestionBankTabs.jsx'
import QuestionDetailsDrawer from './QuestionDetailsDrawer.jsx'
import QuestionsTable from './QuestionsTable.jsx'
import DeleteQuestionConfirmModal from './modals/DeleteQuestionConfirmModal.jsx'
import QuestionFormModal from './modals/QuestionFormModal.jsx'

function buildQuestionFromForm(form, existingQuestion = null) {
  const base = {
    id: existingQuestion?.id ?? createQuestionId(),
    text: form.text,
    type: form.type,
    categoryId: form.categoryId,
    competencyId: form.competencyId,
    difficulty: form.difficulty,
    status: form.status,
    createdAt: existingQuestion?.createdAt ?? getTodayLabel(),
  }

  if (form.type === 'mcq') {
    return { ...base, mcq: form.mcq }
  }

  if (form.type === 'true_false') {
    return { ...base, trueFalse: form.trueFalse }
  }

  return { ...base, essay: form.essay }
}

function filterQuestions(questions, filters) {
  const query = filters.searchQuery.trim().toLowerCase()

  return questions.filter((question) => {
    if (filters.activeTab === 'drafts' && question.status !== 'draft') {
      return false
    }

    if (query && !question.text.toLowerCase().includes(query)) {
      return false
    }

    if (filters.categoryFilter !== 'all' && question.categoryId !== filters.categoryFilter) {
      return false
    }

    if (
      filters.competencyFilter !== 'all' &&
      question.competencyId !== filters.competencyFilter
    ) {
      return false
    }

    if (filters.typeFilter !== 'all' && question.type !== filters.typeFilter) {
      return false
    }

    if (filters.difficultyFilter !== 'all' && question.difficulty !== filters.difficultyFilter) {
      return false
    }

    return true
  })
}

export default function QuestionBankView({ className }) {
  const [questions, setQuestions] = useState(QUESTIONS_DATA)
  const [activeTab, setActiveTab] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [competencyFilter, setCompetencyFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [difficultyFilter, setDifficultyFilter] = useState('all')

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [editingQuestion, setEditingQuestion] = useState(null)
  const [deletingQuestion, setDeletingQuestion] = useState(null)
  const [detailsQuestion, setDetailsQuestion] = useState(null)

  const stats = useMemo(() => computeQuestionStats(questions), [questions])

  const filteredQuestions = useMemo(
    () =>
      filterQuestions(questions, {
        activeTab,
        searchQuery,
        categoryFilter,
        competencyFilter,
        typeFilter,
        difficultyFilter,
      }),
    [
      questions,
      activeTab,
      searchQuery,
      categoryFilter,
      competencyFilter,
      typeFilter,
      difficultyFilter,
    ],
  )

  const handleCreateQuestion = (_question, form) => {
    const newQuestion = buildQuestionFromForm(form)
    setQuestions((current) => [newQuestion, ...current])
  }

  const handleEditQuestion = (question, form) => {
    const updatedQuestion = buildQuestionFromForm(form, question)
    setQuestions((current) =>
      current.map((item) => (item.id === question.id ? updatedQuestion : item)),
    )
    if (detailsQuestion?.id === question.id) {
      setDetailsQuestion(updatedQuestion)
    }
  }

  const handleDeleteQuestion = (question) => {
    setQuestions((current) => current.filter((item) => item.id !== question.id))
    if (detailsQuestion?.id === question.id) {
      setDetailsQuestion(null)
    }
  }

  return (
    <div className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <QuestionBankPageHeader onCreateQuestion={() => setIsCreateModalOpen(true)} />
      <QuestionBankStats stats={stats} />
      <QuestionBankFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categoryFilter={categoryFilter}
        onCategoryFilterChange={setCategoryFilter}
        competencyFilter={competencyFilter}
        onCompetencyFilterChange={setCompetencyFilter}
        typeFilter={typeFilter}
        onTypeFilterChange={setTypeFilter}
        difficultyFilter={difficultyFilter}
        onDifficultyFilterChange={setDifficultyFilter}
      />
      <QuestionBankTabs activeTab={activeTab} onTabChange={setActiveTab} />
      <QuestionsTable
        questions={filteredQuestions}
        onViewDetails={setDetailsQuestion}
        onEdit={setEditingQuestion}
        onDelete={setDeletingQuestion}
      />

      <QuestionFormModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateQuestion}
        mode="create"
      />

      <QuestionFormModal
        isOpen={Boolean(editingQuestion)}
        onClose={() => setEditingQuestion(null)}
        onSubmit={handleEditQuestion}
        question={editingQuestion}
        mode="edit"
      />

      <DeleteQuestionConfirmModal
        isOpen={Boolean(deletingQuestion)}
        onClose={() => setDeletingQuestion(null)}
        question={deletingQuestion}
        onConfirm={handleDeleteQuestion}
      />

      <QuestionDetailsDrawer
        isOpen={Boolean(detailsQuestion)}
        onClose={() => setDetailsQuestion(null)}
        question={detailsQuestion}
      />
    </div>
  )
}
