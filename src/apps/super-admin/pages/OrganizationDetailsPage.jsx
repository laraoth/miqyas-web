import { useParams } from 'react-router-dom'
import OrganizationDetailsView, {
  OrganizationDetailsNotFound,
} from '../features/organizations/components/OrganizationDetailsView.jsx'
import { useOrganizationDetails } from '../features/organizations/hooks/useOrganizationDetails.js'

export default function OrganizationDetailsPage() {
  const { organizationId } = useParams()
  const {
    organization,
    isLoading,
    error,
    successMessage,
    notFound,
    isSubmitting,
    updateOrganization,
    suspendOrganization,
    reactivateOrganization,
  } = useOrganizationDetails(organizationId)

  if (isLoading) {
    return (
      <div dir="rtl" className="p-4 text-sm text-[#64748B]">
        جاري تحميل بيانات المنظمة...
      </div>
    )
  }

  if (notFound) {
    return <OrganizationDetailsNotFound />
  }

  if (error && !organization) {
    return (
      <div dir="rtl" className="flex flex-col gap-3 p-4">
        <p className="text-sm text-[#B91C1C]">{error}</p>
      </div>
    )
  }

  return (
    <OrganizationDetailsView
      organization={organization}
      onUpdateOrganization={updateOrganization}
      onSuspendOrganization={suspendOrganization}
      onReactivateOrganization={reactivateOrganization}
      isSubmitting={isSubmitting}
      apiError={error}
      successMessage={successMessage}
    />
  )
}
