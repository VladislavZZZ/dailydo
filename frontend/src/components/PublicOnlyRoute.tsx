import { Navigate, Outlet , useLocation, type Location} from 'react-router-dom'
import { useCurrentUser } from '../hooks/useCurrentUser'
import { FullPageSpinner } from './FullPageSpinner'

export function PublicOnlyRoute() {
  const { user, loading } = useCurrentUser()
  const location = useLocation()

  if (loading) return <FullPageSpinner />
  if (user){
    const from = (location.state as { from?: Location } | null)?.from?.pathname ?? '/'
    return <Navigate to={from} replace />
  }

  return <Outlet />
}