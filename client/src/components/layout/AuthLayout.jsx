import React from 'react'

function AuthLayout({ children }) {
  return (
    <div className="auth-layout">
      <div className="auth-card">
        <div className="auth-logo">
          <span className="auth-logo-icon">🏥</span>
          <h1 className="auth-logo-title">HealthPlan Hub</h1>
        </div>
        {children}
      </div>
    </div>
  )
}

export default AuthLayout
