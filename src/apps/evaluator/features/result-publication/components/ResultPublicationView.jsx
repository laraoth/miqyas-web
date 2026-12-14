import { useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { useResultPublication } from '../hooks/useResultPublication.js'
import PublishResultConfirmModal from './modals/PublishResultConfirmModal.jsx'
import PublicationDetailsDrawer from './PublicationDetailsDrawer.jsx'
import PublishedResultDetailsDrawer from './PublishedResultDetailsDrawer.jsx'
import PublishedResultsTable from './PublishedResultsTable.jsx'
import ReadyForPublicationTable from './ReadyForPublicationTable.jsx'
import ResultPublicationFilters from './ResultPublicationFilters.jsx'
import ResultPublicationPageHeader from './ResultPublicationPageHeader.jsx'
import ResultPublicationStats from './ResultPublicationStats.jsx'
import ResultPublicationTabs from './ResultPublicationTabs.jsx'

export default function ResultPublicationView({ className }) {
  const {
    readySessions,
    publishedSessions,
    readyPublishCount,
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
    publicationStatusFilter,
    setPublicationStatusFilter,
    publishSession,
    refetch,
  } = useResultPublication()

  const [activeTab, setActiveTab] = useState('ready')
  const [detailsSession, setDetailsSession] = useState(null)
  const [publishedDetailsSession, setPublishedDetailsSession] = useState(null)
  const [publishingSession, setPublishingSession] = useState(null)

  const handlePublish = async (session) => {
    try {
      await publishSession(session.id)
      setPublishingSession(null)
      setDetailsSession(null)
      setActiveTab('published')
    } catch {
      // Hook surfaces error.
    }
  }

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    if (tab === 'published') {
      setPublicationStatusFilter('all')
    }
  }

  return (
    <div className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3 pb-6', className)}>
      <ResultPublicationPageHeader onRefresh={refetch} isRefreshing={isLoading || isSubmitting} />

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

      <ResultPublicationStats stats={stats} />
      <ResultPublicationTabs
        activeTab={activeTab}
        onTabChange={handleTabChange}
        readyCount={readyPublishCount}
      />
      <ResultPublicationFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        examFilter={examFilter}
        onExamFilterChange={setExamFilter}
        publicationStatusFilter={publicationStatusFilter}
        onPublicationStatusFilterChange={setPublicationStatusFilter}
        examOptions={examFilterOptions}
      />

      {isLoading ? (
        <p className="rounded-2xl border border-[#E2E8F0] bg-white px-3 py-6 text-center text-sm text-[#64748B]">
          جاري تحميل النتائج...
        </p>
      ) : activeTab === 'ready' ? (
        <ReadyForPublicationTable
          sessions={readySessions}
          onViewDetails={setDetailsSession}
          onPublish={setPublishingSession}
          emptyMessage="لا توجد نتائج جاهزة للنشر من الجلسات المكتملة."
        />
      ) : (
        <PublishedResultsTable
          sessions={publishedSessions}
          onViewDetails={setPublishedDetailsSession}
        />
      )}

      <PublicationDetailsDrawer
        isOpen={Boolean(detailsSession)}
        onClose={() => setDetailsSession(null)}
        session={detailsSession}
      />

      <PublishedResultDetailsDrawer
        isOpen={Boolean(publishedDetailsSession)}
        onClose={() => setPublishedDetailsSession(null)}
        session={publishedDetailsSession}
      />

      <PublishResultConfirmModal
        isOpen={Boolean(publishingSession)}
        onClose={() => setPublishingSession(null)}
        session={publishingSession}
        onConfirm={handlePublish}
        isSubmitting={isSubmitting}
      />
    </div>
  )
}
