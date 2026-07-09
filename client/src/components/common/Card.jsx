import React from 'react'

function Card({ title, children, className = '', actions }) {
  return (
    <div className={`card ${className}`} style={{ background: '#fff', borderRadius: 8, boxShadow: '0 1px 4px rgba(0,0,0,.08)', overflow: 'hidden' }}>
      {(title || actions) && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderBottom: '1px solid #e2e8f0' }}>
          {title && <h3 style={{ fontSize: 15, fontWeight: 600 }}>{title}</h3>}
          {actions && <div>{actions}</div>}
        </div>
      )}
      <div style={{ padding: 20 }}>{children}</div>
    </div>
  )
}
export default Card
