
import { NavLink } from 'react-router-dom'
import {
  HeartPulse,
  LayoutDashboard,
  Activity,
  Info,
  ShieldCheck
} from 'lucide-react'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/prediction', label: 'New Prediction', icon: Activity },
  { to: '/about', label: 'About System', icon: Info },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <HeartPulse size={25} />
        </div>
        <div>
          <h2>CardioAI</h2>
          <span>Health Intelligence</span>
        </div>
      </div>

      <p className="nav-heading">WORKSPACE</p>

      <nav className="nav-links">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={19} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <ShieldCheck size={22} />
        <div>
          <strong>AI Powered</strong>
          <p>ANN Prediction Model</p>
        </div>
      </div>
    </aside>
  )
}
