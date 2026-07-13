import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import billingService from '../../services/billingService'

function InvoiceView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [inv, setInv]         = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  useEffect(() => {
    billingService.getById(id)
      .then((res) => setInv(res.data.data))
      .catch(() => setError('Could not load this invoice.'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <DashboardLayout><p className="page-subtitle">Loading invoice…</p></DashboardLayout>
  if (error || !inv) {
    return (
      <DashboardLayout>
        <p className="form-error">{error || 'Invoice not found.'}</p>
        <Button variant="secondary" onClick={() => navigate('/billing')}>← Back</Button>
      </DashboardLayout>
    )
  }

  const items = inv.items || []
  const total = items.reduce((s, it) => s + Number(it.amount), 0)

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Invoice</h1><p className="page-subtitle">#{inv.id}</p></div>
        <div className="page-header-actions">
          <Button variant="secondary" onClick={() => navigate('/billing')}>← Back</Button>
          <Button variant="primary" onClick={() => window.print()}>Print</Button>
        </div>
      </div>
      <div className="section-card" style={{ padding: 32, maxWidth: 720, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #2563eb', paddingBottom: 16, marginBottom: 20 }}>
          <div><h2 style={{ fontSize: 20, fontWeight: 700, color: '#2563eb' }}>HealthPlan Hub</h2><p style={{ fontSize: 13, color: '#64748b' }}>Hospital Management System</p></div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontWeight: 700, fontSize: 16 }}>INVOICE</p>
            <p style={{ fontSize: 13, color: '#64748b' }}>#{inv.id} • {inv.date ? new Date(inv.date).toLocaleDateString() : '—'}</p>
            <span className={`badge badge--${inv.status?.toLowerCase()}`}>{inv.status}</span>
          </div>
        </div>
        <div style={{ marginBottom: 20, fontSize: 14 }}>
          <p><strong>Bill To:</strong> {inv.patient?.name || '—'}</p>
          <p style={{ color: '#64748b' }}>{inv.patient?.phone || '—'}</p>
          <p style={{ marginTop: 8 }}><strong>Payment:</strong> {inv.paymentMethod || '—'} &nbsp;|&nbsp; <strong>Insurance:</strong> {inv.insuranceInfo || '—'}</p>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 20, fontSize: 14 }}>
          <thead><tr style={{ background: '#f8fafc' }}>
            {['Description', 'Category', 'Amount'].map((h) => <th key={h} style={{ padding: '8px 12px', textAlign: 'left', border: '1px solid #e2e8f0', fontSize: 12, color: '#64748b', textTransform: 'uppercase' }}>{h}</th>)}
          </tr></thead>
          <tbody>
            {items.length === 0 && (
              <tr><td colSpan={3} style={{ padding: 12, textAlign: 'center', color: '#94a3b8', border: '1px solid #e2e8f0' }}>No line items</td></tr>
            )}
            {items.map((it, i) => (
              <tr key={it.id || i}>
                <td style={{ padding: '10px 12px', border: '1px solid #e2e8f0' }}>{it.description}</td>
                <td style={{ padding: '10px 12px', border: '1px solid #e2e8f0', color: '#64748b' }}>{it.category}</td>
                <td style={{ padding: '10px 12px', border: '1px solid #e2e8f0', textAlign: 'right', fontWeight: 600 }}>Rs. {it.amount}</td>
              </tr>
            ))}
            <tr style={{ background: '#f8fafc', fontWeight: 700 }}>
              <td colSpan={2} style={{ padding: '10px 12px', border: '1px solid #e2e8f0', textAlign: 'right' }}>Total</td>
              <td style={{ padding: '10px 12px', border: '1px solid #e2e8f0', textAlign: 'right', color: '#2563eb' }}>Rs. {total}</td>
            </tr>
            <tr>
              <td colSpan={2} style={{ padding: '10px 12px', border: '1px solid #e2e8f0', textAlign: 'right' }}>Paid</td>
              <td style={{ padding: '10px 12px', border: '1px solid #e2e8f0', textAlign: 'right' }}>Rs. {inv.paidAmount}</td>
            </tr>
            <tr>
              <td colSpan={2} style={{ padding: '10px 12px', border: '1px solid #e2e8f0', textAlign: 'right', fontWeight: 700 }}>Balance Due</td>
              <td style={{ padding: '10px 12px', border: '1px solid #e2e8f0', textAlign: 'right', fontWeight: 700, color: total - inv.paidAmount > 0 ? '#dc2626' : '#16a34a' }}>
                Rs. {(total - inv.paidAmount).toFixed(2)}
              </td>
            </tr>
          </tbody>
        </table>
        <p style={{ fontSize: 13, color: '#64748b', textAlign: 'center', marginTop: 24 }}>Thank you for choosing HealthPlan Hub</p>
      </div>
    </DashboardLayout>
  )
}
export default InvoiceView
