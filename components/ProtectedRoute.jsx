import { Navigate } from 'react-router-dom'
import { useWallet } from '../context/useWallet'

export default function ProtectedRoute({ children, role }) {
  const { role: activeRole } = useWallet()
  if (!activeRole) return <Navigate to="/login" replace />
  if (role && role !== activeRole) return <Navigate to={`/app/${activeRole}`} replace />
  return children
}
