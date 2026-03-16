import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../domain/authStore'

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { state } = useAuth()
  const location = useLocation()
  if (!state.currentUser) return <Navigate to="/auth/login" replace state={{ from: location }} />
  return children
}

