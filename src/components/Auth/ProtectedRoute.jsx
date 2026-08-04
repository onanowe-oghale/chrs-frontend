import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'
import LoadingSpinner from '../Common/LoadingSpinner.jsx'

export default function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, loading, user } = useAuth()
  const location = useLocation()
  if (loading) return <LoadingSpinner text="Restoring your session..." />
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />
  if (requiredRole && user.role !== requiredRole) return <Navigate to="/unauthorized" replace />
  return children
}
