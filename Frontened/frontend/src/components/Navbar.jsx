
import { Bell, HeartPulse } from 'lucide-react'
import { useLocation } from 'react-router-dom'

const titles = {
  '/': 'Dashboard',
  '/prediction': 'Patient Assessment',
  '/about': 'About CardioAI'
}

export default function Navbar() {
  const location = useLocation()

  return (
    <header className="navbar">
      <div>
        <h1>{titles[location.pathname] || 'CardioAI'}</h1>
        <p>Cardiovascular Health Prediction System</p>
      </div>

      <div className="nav-actions">
        <span className="system-status">
          <span className="status-dot" />
          AI System
        </span>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="profile-avatar">
          <HeartPulse size={21} />
        </div>
      </div>
    </header>
  )
}
