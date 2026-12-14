import { useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { useManualGrading } from '../hooks/useManualGrading.js'
import CompletedEvaluationsTable from './CompletedEvaluationsTable.jsx'
import EvaluationDetailsDrawer from './EvaluationDetailsDrawer.jsx'
import GradingDrawer from './GradingDrawer.jsx'
import ManualGradingFilters from './ManualGradingFilters.jsx'
import ManualGradingPageHeader from './ManualGradingPageHeader.jsx'
import ManualGradingStats from './ManualGradingStats.jsx'
import ManualGradingTabs from './ManualGradingTabs.jsx'
import PendingEvaluationsTable from './PendingEvaluationsTable.jsx'

export default function ManualGradingView({ className }) {
  const {
    pendingEvaluations,
    completedEvaluations,
    allPendingCount,
    stats,
    examFilterOptions,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    searchQuery,
    setSearchQuery,
    examFilter,
    setExamFilter,
    statusFilter,
    setStatusFilter,
    scoreEvaluation,
    refetch,
  } = useManualGrading()

  const [activeTab, setActiveTab] = useState('pending')
  const [gradingEvaluation, setGradingEvaluation] = useState(null)
  const [detailsEvaluation, setDetailsEvaluation] = useState(null)

  const handleSaveGrading = async (evaluation, gradingForm) => {
    await scoreEvaluation(evaluation, gradingForm)
    setGradingEvaluation(null)
  }

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setStatusFilter('all')
  }

  return (
    <div className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <ManualGradingPageHeader onRefresh={refetch} isRefreshing={isLoading || isSubmitting} />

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

      <ManualGradingStats stats={stats} />
      <ManualGradingTabs
        activeTab={activeTab}
        onTabChange={handleTabChange}
        pendingCount={allPendingCount}
      />
      <ManualGradingFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        examFilter={examFilter}
        onExamFilterChange={setExamFilter}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        showStatusFilter={activeTab === 'pending'}
        examOptions={examFilterOptions}
      />

      {isLoading ? (
        <p className="rounded-2xl border border-[#E2E8F0] bg-white px-3 py-6 text-center text-sm text-[#64748B]">
          جاري تحميل التقييمات...
        </p>
      ) : activeTab === 'pending' ? (
        <PendingEvaluationsTable
          evaluations={pendingEvaluations}
          onGrade={setGradingEvaluation}
          emptyMessage="لا توجد تقييمات معلّقة للجلسات المكتملة."
        />
      ) : (
        <CompletedEvaluationsTable
          evaluations={completedEvaluations}
          onViewDetails={setDetailsEvaluation}
        />
      )}

      <GradingDrawer
        isOpen={Boolean(gradingEvaluation)}
        onClose={() => setGradingEvaluation(null)}
        evaluation={gradingEvaluation}
        onSave={handleSaveGrading}
        isSubmitting={isSubmitting}
      />

      <EvaluationDetailsDrawer
        isOpen={Boolean(detailsEvaluation)}
        onClose={() => setDetailsEvaluation(null)}
        evaluation={detailsEvaluation}
      />
    </div>
  )
}
