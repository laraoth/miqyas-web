import { useMemo, useState } from 'react'
import { cn } from '@/common/utils/cn.js'
import { buildOrganizationStats } from '../mappers/tenantMapper.js'
import { useOrganizations } from '../hooks/useOrganizations.js'
import CreateOrganizationModal from './CreateOrganizationModal.jsx'
import {
  ReactivateOrganizationConfirmModal,
  SuspendOrganizationConfirmModal,
} from './modals/TenantLifecycleConfirmModals.jsx'
import OrganizationsPageHeader from './OrganizationsPageHeader.jsx'
import OrganizationsStats from './OrganizationsStats.jsx'
import OrganizationsTable from './OrganizationsTable.jsx'

function filterOrganizations(organizations, searchQuery, activeFilter) {
  const normalizedQuery = searchQuery.trim().toLowerCase()

  return organizations.filter((org) => {
    const matchesFilter =
      activeFilter === 'all' ||
      (activeFilter === 'pending' ? org.status === 'pending' : org.status === activeFilter)

    if (!matchesFilter) return false

    if (!normalizedQuery) return true

    return [org.name, org.email, org.subdomain]
      .join(' ')
      .toLowerCase()
      .includes(normalizedQuery)
  })
}

export default function OrganizationsView({ className }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [createError, setCreateError] = useState('')
  const [suspendingOrg, setSuspendingOrg] = useState(null)
  const [reactivatingOrg, setReactivatingOrg] = useState(null)

  const {
    organizations,
    isLoading,
    error,
    successMessage,
    isSubmitting,
    createOrganization,
    suspendOrganization,
    reactivateOrganization,
  } = useOrganizations()

  const filteredOrganizations = useMemo(
    () => filterOrganizations(organizations, searchQuery, activeFilter),
    [organizations, searchQuery, activeFilter],
  )

  const stats = useMemo(() => buildOrganizationStats(organizations), [organizations])

  const handleCreateOrganization = async (form) => {
    setCreateError('')

    try {
      await createOrganization(form)
      setIsCreateModalOpen(false)
    } catch (requestError) {
      setCreateError(requestError.message)
    }
  }

  const handleSuspend = async () => {
    if (!suspendingOrg?.id) return
    await suspendOrganization(suspendingOrg.id)
    setSuspendingOrg(null)
  }

  const handleReactivate = async () => {
    if (!reactivatingOrg?.id) return
    await reactivateOrganization(reactivatingOrg.id)
    setReactivatingOrg(null)
  }

  return (
    <div
      dir="rtl"
      className={cn('flex flex-col gap-2 bg-[#F8FAFC] p-3', className)}
    >
      <OrganizationsPageHeader onAddOrganization={() => setIsCreateModalOpen(true)} />
      <OrganizationsStats stats={stats} />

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

      <OrganizationsTable
        organizations={filteredOrganizations}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        isLoading={isLoading}
        isSubmitting={isSubmitting}
        totalCount={organizations.length}
        onSuspend={setSuspendingOrg}
        onReactivate={setReactivatingOrg}
      />

      <CreateOrganizationModal
        isOpen={isCreateModalOpen}
        onClose={() => {
          setCreateError('')
          setIsCreateModalOpen(false)
        }}
        onSubmit={handleCreateOrganization}
        isSubmitting={isSubmitting}
        apiError={createError}
      />

      <SuspendOrganizationConfirmModal
        isOpen={Boolean(suspendingOrg)}
        onClose={() => setSuspendingOrg(null)}
        organization={suspendingOrg}
        onConfirm={handleSuspend}
        isSubmitting={isSubmitting}
      />

      <ReactivateOrganizationConfirmModal
        isOpen={Boolean(reactivatingOrg)}
        onClose={() => setReactivatingOrg(null)}
        organization={reactivatingOrg}
        onConfirm={handleReactivate}
        isSubmitting={isSubmitting}
      />
    </div>
  )
}
