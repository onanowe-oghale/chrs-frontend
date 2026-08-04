import { NavLink } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'
import LogoutButton from '../Auth/LogoutButton.jsx'

export default function Navbar() {
  const { user } = useAuth()
  const links = user?.role === 'admin'
    ? [['/admin', 'Overview'], ['/admin/reports', 'Reports'], ['/admin/alerts', 'Alerts']]
    : [['/dashboard', 'Dashboard'], ['/report', 'New report']]
  return <header className="navbar">
    <NavLink className="brand" to={user?.role === 'admin' ? '/admin' : '/dashboard'}><span className="brand-mark">+</span><span>CHRS</span></NavLink>
    <nav className="nav-links">{links.map(([to, label]) => <NavLink key={to} to={to} end>{label}</NavLink>)}<LogoutButton /></nav>
  </header>
}
