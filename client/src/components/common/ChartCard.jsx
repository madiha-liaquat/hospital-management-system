import React from 'react'

function ChartCard({ title, children, className = '' }) {
  return (
    <div className={`chart-card ${className}`}>
      <div className="chart-card-header">
        <h3 className="chart-card-title">{title}</h3>
      </div>
      <div className="chart-card-body">
        {children ?? (
          <div className="chart-placeholder">
            <span>📊</span>
            <p>Chart will be rendered here</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ChartCard
