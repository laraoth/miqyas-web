import { useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { useResults } from '../hooks/useResults.js'
import ResultDetailsDrawer from './ResultDetailsDrawer.jsx'
import ResultsFilters from './ResultsFilters.jsx'
import ResultsPageHeader from './ResultsPageHeader.jsx'
import ResultsPagination from './ResultsPagination.jsx'
import ResultsStats from './ResultsStats.jsx'
import ResultsTable from './ResultsTable.jsx'
import PublishResultsModal from './modals/PublishResultsModal.jsx'

export default function ResultsView({ className }) {
  const {
    results,
    stats,
    examFilterOptions,
    pagination,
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
    page,
    setPage,
    publishResult,
    downloadCertificate,
    refetch,
  } = useResults()

  const [detailsResult, setDetailsResult] = useState(null)
  const [publishingResult, setPublishingResult] = useState(null)

  const handlePublishResult = async (result) => {
    try {
      const published = await publishResult(result.id)
      setPublishingResult(null)
      if (detailsResult?.id === result.id) {
        setDetailsResult(published)
      }
    } catch {
      // Hook surfaces error.
    }
  }

  return (
    <div dir="rtl" className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <ResultsPageHeader onRefresh={refetch} isRefreshing={isLoading || isSubmitting} />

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

      <ResultsStats stats={stats} />

      <ResultsFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        examFilter={examFilter}
        onExamFilterChange={setExamFilter}
        examOptions={examFilterOptions}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />

      {isLoading ? (
        <p className="rounded-2xl border border-[#E2E8F0] bg-white px-3 py-6 text-center text-sm text-[#64748B]">
          جاري تحميل النتائج...
        </p>
      ) : (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
          <ResultsTable
            results={results}
            onViewDetails={setDetailsResult}
            onPublish={setPublishingResult}
            onDownloadCertificate={(result) => downloadCertificate(result.id).catch(() => {})}
            className="rounded-none border-0 shadow-none"
          />
          <ResultsPagination
            currentPage={page}
            totalPages={pagination.lastPage}
            total={pagination.total}
            pageSize={pagination.perPage}
            onPageChange={setPage}
          />
        </div>
      )}

      <ResultDetailsDrawer
        isOpen={Boolean(detailsResult)}
        onClose={() => setDetailsResult(null)}
        result={detailsResult}
      />

      <PublishResultsModal
        isOpen={Boolean(publishingResult)}
        onClose={() => setPublishingResult(null)}
        result={publishingResult}
        onConfirm={handlePublishResult}
        isSubmitting={isSubmitting}
      />
    </div>
  )
}
