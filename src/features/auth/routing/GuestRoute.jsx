import { Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuthStore.js'
import { resolvePostLoginRedirect } from '../constants/authTypes.js'

export default function GuestRoute({ children }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const user = useAuthStore((state) => state.user)

  if (isAuthenticated && user) {
    return <Navigate to={resolvePostLoginRedirect(user)} replace />
  }

  return children
}
