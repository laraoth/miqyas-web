import { useMemo, useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { QUESTIONS_DATA } from '../../question-bank/constants/questionBankData.js'
import {
  COMPETENCIES_DATA,
  computeCompetencyStats,
  createCompetencyId,
  getTodayLabel,
} from '../constants/competenciesData.js'
import CompetenciesFilters from './CompetenciesFilters.jsx'
import CompetenciesPageHeader from './CompetenciesPageHeader.jsx'
import CompetenciesStats from './CompetenciesStats.jsx'
import CompetenciesTable from './CompetenciesTable.jsx'
import CompetencyDetailsDrawer from './CompetencyDetailsDrawer.jsx'
import CompetencyFormModal from './modals/CompetencyFormModal.jsx'
import DeleteCompetencyConfirmModal from './modals/DeleteCompetencyConfirmModal.jsx'

function buildCompetencyFromForm(form, existingCompetency = null) {
  return {
    id: existingCompetency?.id ?? createCompetencyId(form.name),
    name: form.name,
    description: form.description,
    status: form.status,
    questionCount: existingCompetency?.questionCount ?? 0,
    examCount: existingCompetency?.examCount ?? 0,
    createdAt: existingCompetency?.createdAt ?? getTodayLabel(),
  }
}

function filterCompetencies(competencies, { searchQuery, statusFilter }) {
  const query = searchQuery.trim().toLowerCase()

  return competencies.filter((competency) => {
    if (statusFilter !== 'all' && competency.status !== statusFilter) {
      return false
    }

    if (!query) {
      return true
    }

    return (
      competency.name.toLowerCase().includes(query) ||
      competency.description.toLowerCase().includes(query)
    )
  })
}

export default function CompetenciesView({ className }) {
  const [competencies, setCompetencies] = useState(COMPETENCIES_DATA)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [editingCompetency, setEditingCompetency] = useState(null)
  const [deletingCompetency, setDeletingCompetency] = useState(null)
  const [detailsCompetency, setDetailsCompetency] = useState(null)

  const stats = useMemo(() => computeCompetencyStats(competencies), [competencies])

  const filteredCompetencies = useMemo(
    () => filterCompetencies(competencies, { searchQuery, statusFilter }),
    [competencies, searchQuery, statusFilter],
  )

  const handleCreateCompetency = (_competency, form) => {
    const newCompetency = buildCompetencyFromForm(form)
    setCompetencies((current) => [newCompetency, ...current])
  }

  const handleEditCompetency = (competency, form) => {
    const updatedCompetency = buildCompetencyFromForm(form, competency)
    setCompetencies((current) =>
      current.map((item) => (item.id === competency.id ? updatedCompetency : item)),
    )
    if (detailsCompetency?.id === competency.id) {
      setDetailsCompetency(updatedCompetency)
    }
  }

  const handleDeleteCompetency = (competency) => {
    setCompetencies((current) => current.filter((item) => item.id !== competency.id))
    if (detailsCompetency?.id === competency.id) {
      setDetailsCompetency(null)
    }
  }

  return (
    <div className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <CompetenciesPageHeader onCreateCompetency={() => setIsCreateModalOpen(true)} />
      <CompetenciesStats stats={stats} />
      <CompetenciesFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />
      <CompetenciesTable
        competencies={filteredCompetencies}
        onViewDetails={setDetailsCompetency}
        onEdit={setEditingCompetency}
        onDelete={setDeletingCompetency}
      />

      <CompetencyFormModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateCompetency}
        mode="create"
      />

      <CompetencyFormModal
        isOpen={Boolean(editingCompetency)}
        onClose={() => setEditingCompetency(null)}
        onSubmit={handleEditCompetency}
        competency={editingCompetency}
        mode="edit"
      />

      <DeleteCompetencyConfirmModal
        isOpen={Boolean(deletingCompetency)}
        onClose={() => setDeletingCompetency(null)}
        competency={deletingCompetency}
        onConfirm={handleDeleteCompetency}
      />

      <CompetencyDetailsDrawer
        isOpen={Boolean(detailsCompetency)}
        onClose={() => setDetailsCompetency(null)}
        competency={detailsCompetency}
        questions={QUESTIONS_DATA}
      />
    </div>
  )
}
