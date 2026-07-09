import React from 'react'

function StatCard({ title, value, icon, color = '#4f46e5', trend }) {
  return (
    <div className="stat-card" style={{ '--card-color': color }}>
      <div className="stat-card-body">
        <p className="stat-card-title">{title}</p>
        <p className="stat-card-value">{value}</p>
        {trend !== undefined && (
          <p className={`stat-card-trend ${trend >= 0 ? 'up' : 'down'}`}>
            {trend >= 0 ? '▲' : '▼'} {Math.abs(trend)}% vs last month
          </p>
        )}
      </div>
      <div className="stat-card-icon" style={{ background: color }}>
        {icon}
      </div>
    </div>
  )
}

export default StatCard
