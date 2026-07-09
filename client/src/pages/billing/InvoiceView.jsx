import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'

const DUMMY = {
  id: 'INV001', date: '01 Jul 2024', status: 'Paid',
  patient: { name: 'Rohan Mehta', phone: '9876543210', address: '12, MG Road, Mumbai' },
  paymentMethod: 'Cash', insuranceInfo: '—',
  items: [
    { description: 'OPD Consultation — Dr. Sharma', category: 'Consultation', amount: 500  },
    { description: 'CBC Blood Test',                category: 'Lab Test',     amount: 350  },
    { description: 'Amlodipine 5mg × 30',           category: 'Medicine',     amount: 240  },
    { description: 'Aspirin 75mg × 30',             category: 'Medicine',     amount: 45   },
    { description: 'Registration Charge',            category: 'Other',        amount: 100  },
  ],
  paidAmount: 1235,
}

function InvoiceView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const inv = DUMMY
  const total = inv.items.reduce((s, it) => s + it.amount, 0)

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Invoice</h1><p className="page-subtitle">{inv.id}</p></div>
        <div className="page-header-actions">
          <Button variant="secondary" onClick={() => navigate('/billing')}>← Back</Button>
          <Button variant="primary" onClick={() => window.print()}>🖨️ Print</Button>
        </div>
      </div>
      <div className="section-card" style={{ padding: 32, maxWidth: 720, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #4f46e5', paddingBottom: 16, marginBottom: 20 }}>
          <div><h2 style={{ fontSize: 20, fontWeight: 700, color: '#4f46e5' }}>HealthPlan Hub</h2><p style={{ fontSize: 13, color: '#64748b' }}>Hospital Management System</p></div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontWeight: 700, fontSize: 16 }}>INVOICE</p>
            <p style={{ fontSize: 13, color: '#64748b' }}>{inv.id} • {inv.date}</p>
            <span className={`badge badge--${inv.status.toLowerCase()}`}>{inv.status}</span>
          </div>
        </div>
        <div style={{ marginBottom: 20, fontSize: 14 }}>
          <p><strong>Bill To:</strong> {inv.patient.name}</p>
          <p style={{ color: '#64748b' }}>{inv.patient.phone} • {inv.patient.address}</p>
          <p style={{ marginTop: 8 }}><strong>Payment:</strong> {inv.paymentMethod} &nbsp;|&nbsp; <strong>Insurance:</strong> {inv.insuranceInfo}</p>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 20, fontSize: 14 }}>
          <thead><tr style={{ background: '#f8fafc' }}>
            {['Description', 'Category', 'Amount'].map(h => <th key={h} style={{ padding: '8px 12px', textAlign: 'left', border: '1px solid #e2e8f0', fontSize: 12, color: '#64748b', textTransform: 'uppercase' }}>{h}</th>)}
          </tr></thead>
          <tbody>
            {inv.items.map((it, i) => (
              <tr key={i}>
                <td style={{ padding: '10px 12px', border: '1px solid #e2e8f0' }}>{it.description}</td>
                <td style={{ padding: '10px 12px', border: '1px solid #e2e8f0', color: '#64748b' }}>{it.category}</td>
                <td style={{ padding: '10px 12px', border: '1px solid #e2e8f0', textAlign: 'right', fontWeight: 600 }}>₹{it.amount}</td>
              </tr>
            ))}
            <tr style={{ background: '#f8fafc', fontWeight: 700 }}>
              <td colSpan={2} style={{ padding: '10px 12px', border: '1px solid #e2e8f0', textAlign: 'right' }}>Total</td>
              <td style={{ padding: '10px 12px', border: '1px solid #e2e8f0', textAlign: 'right', color: '#4f46e5' }}>₹{total}</td>
            </tr>
          </tbody>
        </table>
        <p style={{ fontSize: 13, color: '#64748b', textAlign: 'center', marginTop: 24 }}>Thank you for choosing HealthPlan Hub</p>
      </div>
    </DashboardLayout>
  )
}
export default InvoiceView
