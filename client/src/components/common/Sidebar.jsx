import React from 'react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Dashboard',    path: '/dashboard',          icon: '📊' },
  { label: 'Patients',     path: '/patients',           icon: '🧑‍⚕️' },
  { label: 'Doctors',      path: '/doctors',            icon: '👨‍⚕️' },
  { label: 'Appointments', path: '/appointments',       icon: '📅' },
  { label: 'OPD',          path: '/opd',                icon: '🏥' },
  { label: 'IPD',          path: '/ipd',                icon: '🛏️' },
  { label: 'Pharmacy',     path: '/pharmacy/medicines', icon: '💊' },
  { label: 'Laboratory',   path: '/lab',                icon: '🔬' },
  { label: 'Billing',      path: '/billing',            icon: '💰' },
  { label: 'Reports',      path: '/reports',            icon: '📈' },
  { label: 'Settings',     path: '/settings',           icon: '⚙️' },
]

function Sidebar({ isOpen }) {
  return (
    <aside className={`sidebar${isOpen ? '' : ' sidebar--hidden'}`}>
      <div className="sidebar-brand">
        <span>🏥</span>
        {isOpen && <span className="sidebar-brand-name">HealthPlan Hub</span>}
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link${isActive ? ' sidebar-link--active' : ''}`
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            {isOpen && <span className="sidebar-label">{item.label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
