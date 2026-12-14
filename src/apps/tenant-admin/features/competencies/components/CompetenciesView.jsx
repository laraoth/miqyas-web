import { useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { useCompetencies } from '../hooks/useCompetencies.js'
import CompetenciesFilters from './CompetenciesFilters.jsx'
import CompetenciesPageHeader from './CompetenciesPageHeader.jsx'
import CompetenciesStats from './CompetenciesStats.jsx'
import CompetenciesTable from './CompetenciesTable.jsx'
import CompetencyDetailsDrawer from './CompetencyDetailsDrawer.jsx'
import CompetencyFormModal from './modals/CompetencyFormModal.jsx'
import DeleteCompetencyConfirmModal from './modals/DeleteCompetencyConfirmModal.jsx'
import MoveCompetencyModal from './modals/MoveCompetencyModal.jsx'

export default function CompetenciesView({ className }) {
  const {
    competencies,
    allCompetencies,
    stats,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    createCompetency,
    moveCompetency,
    deleteCompetency,
  } = useCompetencies()

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [movingCompetency, setMovingCompetency] = useState(null)
  const [deletingCompetency, setDeletingCompetency] = useState(null)
  const [detailsCompetency, setDetailsCompetency] = useState(null)

  const handleDeleteCompetency = async (competency) => {
    try {
      await deleteCompetency(competency)
      setDeletingCompetency(null)
      if (detailsCompetency?.id === competency.id) {
        setDetailsCompetency(null)
      }
    } catch {
      // Error handled by hook.
    }
  }

  const handleMoveCompetency = async (competency, form) => {
    try {
      await moveCompetency(competency, form)
      setMovingCompetency(null)
      if (detailsCompetency?.id === competency.id) {
        const updated = allCompetencies.find((item) => item.id === competency.id)
        if (updated) setDetailsCompetency(updated)
      }
    } catch {
      // Error handled by hook.
    }
  }

  if (isLoading) {
    return (
      <div className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
        <CompetenciesPageHeader onCreateCompetency={() => setIsCreateModalOpen(true)} />
        <p className="text-sm text-[#64748B]">جاري تحميل الكفاءات...</p>
      </div>
    )
  }

  return (
    <div className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <CompetenciesPageHeader onCreateCompetency={() => setIsCreateModalOpen(true)} />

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

      <CompetenciesStats stats={stats} />
      <CompetenciesFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />
      <CompetenciesTable
        competencies={competencies}
        isSubmitting={isSubmitting}
        onViewDetails={setDetailsCompetency}
        onMove={setMovingCompetency}
        onDelete={setDeletingCompetency}
      />

      <CompetencyFormModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={createCompetency}
        competencies={allCompetencies}
        isSubmitting={isSubmitting}
      />

      <MoveCompetencyModal
        isOpen={Boolean(movingCompetency)}
        onClose={() => setMovingCompetency(null)}
        competency={movingCompetency}
        competencies={allCompetencies}
        onSubmit={handleMoveCompetency}
        isSubmitting={isSubmitting}
      />

      <DeleteCompetencyConfirmModal
        isOpen={Boolean(deletingCompetency)}
        onClose={() => setDeletingCompetency(null)}
        competency={deletingCompetency}
        onConfirm={handleDeleteCompetency}
        isSubmitting={isSubmitting}
      />

      <CompetencyDetailsDrawer
        isOpen={Boolean(detailsCompetency)}
        onClose={() => setDetailsCompetency(null)}
        competency={detailsCompetency}
        competencies={allCompetencies}
      />
    </div>
  )
}
