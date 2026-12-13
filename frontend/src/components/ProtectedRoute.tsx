import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useCurrentUser } from '../hooks/useCurrentUser'
import { FullPageSpinner } from './FullPageSpinner'

export function ProtectedRoute() {
  const { user, loading } = useCurrentUser()
  const location = useLocation()

  if (loading) return <FullPageSpinner />
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />

  return <Outlet />
}