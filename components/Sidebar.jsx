import { Activity, FileText, LayoutDashboard, LockKeyhole, LogOut, Upload, UserRound } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useWallet } from '../context/useWallet'

const patientLinks = [
  { to: '/app/patient', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/app/records', label: 'My records', icon: FileText },
  { to: '/app/upload', label: 'Upload record', icon: Upload },
  { to: '/app/access', label: 'Access control', icon: LockKeyhole },
  { to: '/app/profile', label: 'My profile', icon: UserRound },
]

export default function Sidebar({ mobileOpen, onClose }) {
  const { role, logout } = useWallet()
  const navigate = useNavigate()
  const links = role === 'doctor' ? [{ to: '/app/doctor', label: 'Dashboard', icon: LayoutDashboard, end: true }, { to: '/app/records', label: 'Shared records', icon: FileText }, patientLinks[4]] : patientLinks
  const handleLogout = () => { logout(); navigate('/') }

  return (
    <>
      {mobileOpen && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <NavLink to="/" className="brand" onClick={onClose}>
          <span className="brand-mark"><Activity size={20} strokeWidth={2.5} /></span>
          <span>Careledger<span className="brand-period">.</span></span>
        </NavLink>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {links.map(({ to, label, icon: Icon, end }) => <NavLink key={to + label} to={to} end={end} onClick={onClose} className={({ isActive }) => `side-link ${isActive ? 'active' : ''}`}><Icon size={18} /><span>{label}</span></NavLink>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="demo-chip"><span className="status-dot" />Demo environment</div>
          <button className="side-link logout-link" onClick={handleLogout}><LogOut size={18} /><span>Log out</span></button>
          <div className="sidebar-user"><span className="avatar avatar-teal">{role === 'doctor' ? 'MC' : 'OR'}</span><div><strong>{role === 'doctor' ? 'Dr. Marcus Chen' : 'Olivia Rhye'}</strong><small>{role === 'doctor' ? 'Care provider' : 'Patient account'}</small></div></div>
        </div>
      </aside>
    </>
  )
}
