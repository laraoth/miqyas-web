import { useState } from 'react'
import { Link } from 'react-router-dom'
import EditOrganizationModal from './EditOrganizationModal.jsx'
import {
  ReactivateOrganizationConfirmModal,
  SuspendOrganizationConfirmModal,
} from './modals/TenantLifecycleConfirmModals.jsx'
import OrganizationDetailsActivity from './details/OrganizationDetailsActivity.jsx'
import OrganizationDetailsHeader from './details/OrganizationDetailsHeader.jsx'
import OrganizationDetailsInfo from './details/OrganizationDetailsInfo.jsx'
import OrganizationDetailsStats from './details/OrganizationDetailsStats.jsx'
import OrganizationDetailsSummaryCard from './details/OrganizationSummaryCard.jsx'
import OrganizationFeatureFlags from './details/OrganizationFeatureFlags.jsx'
import OrganizationIntegrations from './details/OrganizationIntegrations.jsx'

export default function OrganizationDetailsView({
  organization,
  onUpdateOrganization,
  onSuspendOrganization,
  onReactivateOrganization,
  isSubmitting = false,
  apiError = '',
  successMessage = '',
}) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isSuspendOpen, setIsSuspendOpen] = useState(false)
  const [isReactivateOpen, setIsReactivateOpen] = useState(false)
  const [editError, setEditError] = useState('')

  const handleUpdateOrganization = async (form) => {
    setEditError('')

    try {
      await onUpdateOrganization?.(form)
      setIsEditModalOpen(false)
    } catch (requestError) {
      setEditError(requestError.message)
    }
  }

  const handleSuspend = async () => {
    await onSuspendOrganization?.()
    setIsSuspendOpen(false)
  }

  const handleReactivate = async () => {
    await onReactivateOrganization?.()
    setIsReactivateOpen(false)
  }

  if (!organization) return null

  return (
    <>
      <div dir="rtl" className="flex flex-col gap-2 p-3">
        <OrganizationDetailsHeader
          organization={organization}
          isSubmitting={isSubmitting}
          onEditClick={() => {
            setEditError('')
            setIsEditModalOpen(true)
          }}
          onSuspendClick={() => setIsSuspendOpen(true)}
          onReactivateClick={() => setIsReactivateOpen(true)}
        />

        {apiError ? (
          <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
            {apiError}
          </div>
        ) : null}

        {successMessage ? (
          <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-2 text-sm text-[#15803D]">
            {successMessage}
          </div>
        ) : null}

        <OrganizationDetailsSummaryCard organization={organization} />

        {organization.stats?.length > 0 ? (
          <OrganizationDetailsStats stats={organization.stats} />
        ) : null}

        <div className="grid grid-cols-1 gap-2 xl:grid-cols-[minmax(0,1fr)_300px]">
          <div className="flex flex-col gap-2">
            <OrganizationDetailsInfo organization={organization} />
            <OrganizationFeatureFlags featureFlags={organization.featureFlags} />
            {organization.integrations?.length > 0 ? (
              <OrganizationIntegrations integrations={organization.integrations} />
            ) : null}
          </div>
          {organization.activities?.length > 0 ? (
            <OrganizationDetailsActivity activities={organization.activities} />
          ) : null}
        </div>
      </div>

      <EditOrganizationModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setEditError('')
          setIsEditModalOpen(false)
        }}
        organization={organization}
        onSubmit={handleUpdateOrganization}
        isSubmitting={isSubmitting}
        apiError={editError}
      />

      <SuspendOrganizationConfirmModal
        isOpen={isSuspendOpen}
        onClose={() => setIsSuspendOpen(false)}
        organization={organization}
        onConfirm={handleSuspend}
        isSubmitting={isSubmitting}
      />

      <ReactivateOrganizationConfirmModal
        isOpen={isReactivateOpen}
        onClose={() => setIsReactivateOpen(false)}
        organization={organization}
        onConfirm={handleReactivate}
        isSubmitting={isSubmitting}
      />
    </>
  )
}

export function OrganizationDetailsNotFound() {
  return (
    <div dir="rtl" className="flex flex-col items-start gap-3 p-4 sm:p-5">
      <h1 className="text-2xl font-bold text-[#0F172A]">المنظمة غير موجودة</h1>
      <p className="text-sm text-[#64748B]">لم نتمكن من العثور على المنظمة المطلوبة.</p>
      <Link
        to="/super-admin/organizations"
        className="text-sm font-semibold text-[#0D9488] hover:underline"
      >
        العودة إلى قائمة المنظمات
      </Link>
    </div>
  )
}
