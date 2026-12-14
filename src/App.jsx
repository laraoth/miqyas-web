import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import {
  AcceptInvitePage,
  ForgotPasswordPage,
  LoginPage,
  ResetPasswordPage,
} from '@/common/pages'
import {
  AUTH_TYPES,
  GuestRoute,
  ProtectedRoute,
} from '@/features/auth'
import AdminLayout from './apps/super-admin/layouts/AdminLayout.jsx'
import { superAdminRoutes } from './apps/super-admin/routes/superAdminRoutes.jsx'
import TenantAdminLayout from './apps/tenant-admin/layouts/TenantAdminLayout.jsx'
import { tenantAdminRoutes } from './apps/tenant-admin/routes/tenantAdminRoutes.jsx'
import EvaluatorLayout from './apps/evaluator/layouts/EvaluatorLayout.jsx'
import { evaluatorRoutes } from './apps/evaluator/routes/evaluatorRoutes.jsx'
import ProctorLayout from './apps/proctor/layouts/ProctorLayout.jsx'
import { proctorRoutes } from './apps/proctor/routes/proctorRoutes.jsx'
import { candidateShellRoutes } from './apps/candidate/routes/candidateRoutes.jsx'
import ThemeSync from '@/common/theme/ThemeSync.jsx'
import LocaleSync from '@/common/i18n/LocaleSync.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <ThemeSync />
      <LocaleSync />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/examinee" element={<Navigate to="/candidate" replace />} />

        <Route
          path="/login"
          element={
            <GuestRoute>
              <LoginPage />
            </GuestRoute>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <GuestRoute>
              <ForgotPasswordPage />
            </GuestRoute>
          }
        />
        <Route
          path="/reset-password"
          element={
            <GuestRoute>
              <ResetPasswordPage />
            </GuestRoute>
          }
        />
        <Route
          path="/accept-invite"
          element={
            <GuestRoute>
              <AcceptInvitePage />
            </GuestRoute>
          }
        />
        <Route
          path="/super-admin/login"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="/super-admin"
          element={
            <ProtectedRoute allowedRoles={[AUTH_TYPES.SUPER_ADMIN]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          {superAdminRoutes}
        </Route>

        <Route
          path="/tenant-admin"
          element={
            <ProtectedRoute allowedRoles={[AUTH_TYPES.TENANT_ADMIN]}>
              <TenantAdminLayout />
            </ProtectedRoute>
          }
        >
          {tenantAdminRoutes}
        </Route>

        <Route
          path="/evaluator"
          element={
            <ProtectedRoute allowedRoles={[AUTH_TYPES.EVALUATOR]}>
              <EvaluatorLayout />
            </ProtectedRoute>
          }
        >
          {evaluatorRoutes}
        </Route>

        <Route
          path="/proctor"
          element={
            <ProtectedRoute allowedRoles={[AUTH_TYPES.PROCTOR]}>
              <ProctorLayout />
            </ProtectedRoute>
          }
        >
          {proctorRoutes}
        </Route>

        <Route
          path="/candidate"
          element={
            <ProtectedRoute allowedRoles={[AUTH_TYPES.EXAMINEE]}>
              <Outlet />
            </ProtectedRoute>
          }
        >
          {candidateShellRoutes}
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
