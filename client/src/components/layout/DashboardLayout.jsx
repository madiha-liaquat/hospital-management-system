import React, { useState } from 'react'
import Navbar from '../common/Navbar'
import Sidebar from '../common/Sidebar'

function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className={`dashboard-layout${sidebarOpen ? '' : ' sidebar-collapsed'}`}>
      <Sidebar isOpen={sidebarOpen} />
      <div className="dashboard-main">
        <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <main className="dashboard-content">
          {children}
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
