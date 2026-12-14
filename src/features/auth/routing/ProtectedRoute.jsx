import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuthStore.js'
import { resolvePostLoginRedirect, resolveUserAuthType } from '../constants/authTypes.js'

export default function ProtectedRoute({ allowedRoles, children }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const user = useAuthStore((state) => state.user)
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (allowedRoles?.length) {
    const authType = resolveUserAuthType(user)

    if (!authType || !allowedRoles.includes(authType)) {
      return <Navigate to={resolvePostLoginRedirect(user) ?? '/login'} replace />
    }
  }

  return children
}
