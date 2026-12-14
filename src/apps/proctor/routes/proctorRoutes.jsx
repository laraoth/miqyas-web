import { Navigate, Route } from 'react-router-dom'
import LiveSessionsPage from '../pages/LiveSessionsPage.jsx'
import TerminatedSessionsPage from '../pages/TerminatedSessionsPage.jsx'
import AccountPage from '../pages/AccountPage.jsx'

export const proctorRoutes = (
  <>
    <Route index element={<Navigate to="sessions" replace />} />
    <Route path="sessions" element={<LiveSessionsPage />} />
    <Route path="terminated" element={<TerminatedSessionsPage />} />
    <Route path="account" element={<AccountPage />} />
  </>
)
