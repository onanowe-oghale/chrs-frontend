import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'

export default function LogoutButton() {
  const { logout } = useAuth(); const navigate = useNavigate()
  return <button className="btn btn-secondary" onClick={() => { logout(); navigate('/login') }}>Sign out</button>
}
