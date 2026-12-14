import { Navigate, Route } from 'react-router-dom'
import OrganizationDetailsPage from '../pages/OrganizationDetailsPage.jsx'
import OrganizationsPage from '../pages/OrganizationsPage.jsx'
import SystemStatusPage from '../pages/SystemStatusPage.jsx'
import AccountPage from '../pages/AccountPage.jsx'

export const superAdminRoutes = (
  <>
    <Route index element={<Navigate to="organizations" replace />} />
    <Route path="organizations" element={<OrganizationsPage />} />
    <Route path="organizations/:organizationId" element={<OrganizationDetailsPage />} />
    <Route path="system-status" element={<SystemStatusPage />} />
    <Route path="account" element={<AccountPage />} />
  </>
)
