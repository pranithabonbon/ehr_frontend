import { useState } from 'react'
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Sidebar from './components/Sidebar'
import { AppDataProvider } from './context/AppDataContext'
import { useWallet } from './context/useWallet'
import { WalletProvider } from './context/WalletContext'
import AccessControl from './pages/AccessControl'
import DoctorDashboard from './pages/DoctorDashboard'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import MyRecords from './pages/MyRecords'
import PatientDashboard from './pages/PatientDashboard'
import Profile from './pages/Profile'
import UploadRecord from './pages/UploadRecord'
import './App.css'

function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { role } = useWallet()
  const location = useLocation()
  const pageTitles = {
    '/app/patient': ['Dashboard', 'Your health records, access permissions, and recent activity.'],
    '/app/doctor': ['Dashboard', 'Patient records shared with your care team.'],
    '/app/records': [role === 'doctor' ? 'Shared records' : 'My records', 'Your health information, organized in one place.'],
    '/app/upload': ['Upload record', 'Add a health record to your private library.'],
    '/app/access': ['Access control', 'Manage the providers who can see your information.'],
    '/app/profile': ['My profile', 'Your account details and wallet connection.'],
  }
  const [title, subtitle] = pageTitles[location.pathname] || pageTitles['/app/patient']
  return <div className="app-shell"><Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} /><div className="app-main"><Navbar title={title} subtitle={subtitle} onMenu={() => setMobileOpen(true)} /><Outlet /></div></div>
}

function DashboardRedirect() {
  const { role } = useWallet()
  return <Navigate to={`/app/${role === 'doctor' ? 'doctor' : 'patient'}`} replace />
}

function AppRoutes() {
  return <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/app" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
      <Route index element={<DashboardRedirect />} />
      <Route path="patient" element={<ProtectedRoute role="patient"><PatientDashboard /></ProtectedRoute>} />
      <Route path="doctor" element={<ProtectedRoute role="doctor"><DoctorDashboard /></ProtectedRoute>} />
      <Route path="records" element={<MyRecords />} />
      <Route path="upload" element={<ProtectedRoute role="patient"><UploadRecord /></ProtectedRoute>} />
      <Route path="access" element={<ProtectedRoute role="patient"><AccessControl /></ProtectedRoute>} />
      <Route path="profile" element={<Profile />} />
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
}

export default function App() {
  return <WalletProvider><AppDataProvider><BrowserRouter><AppRoutes /></BrowserRouter></AppDataProvider></WalletProvider>
}
