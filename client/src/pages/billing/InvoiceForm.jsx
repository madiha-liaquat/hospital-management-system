import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'

const CATEGORIES = ['Consultation', 'Lab Test', 'Medicine', 'Room Charges', 'Other']

function InvoiceForm() {
  const navigate = useNavigate()
  const [patient, setPatient]   = useState('')
  const [date, setDate]         = useState('')
  const [payment, setPayment]   = useState('Cash')
  const [insurance, setInsurance] = useState('')
  const [items, setItems]       = useState([{ description: '', category: 'Consultation', amount: '' }])

  const updateItem = (i, field, value) => { const u = [...items]; u[i][field] = value; setItems(u) }
  const addItem    = () => setItems([...items, { description: '', category: 'Consultation', amount: '' }])
  const removeItem = (i) => setItems(items.filter((_, idx) => idx !== i))
  const total      = items.reduce((sum, it) => sum + (parseFloat(it.amount) || 0), 0)
  const handleSubmit = e => { e.preventDefault(); navigate('/billing') }

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Generate Invoice</h1></div>
        <Button variant="secondary" onClick={() => navigate('/billing')}>← Back</Button>
      </div>
      <div className="section-card" style={{ padding: 24 }}>
        <form onSubmit={handleSubmit}>
          <div className="form-grid" style={{ marginBottom: 24 }}>
            <div className="form-group"><label className="form-label">Patient *</label><input className="form-input" value={patient} onChange={e => setPatient(e.target.value)} /></div>
            <div className="form-group"><label className="form-label">Date *</label><input type="date" className="form-input" value={date} onChange={e => setDate(e.target.value)} /></div>
            <div className="form-group"><label className="form-label">Payment Method</label>
              <select className="form-input" value={payment} onChange={e => setPayment(e.target.value)}>
                {['Cash','Card','UPI','Insurance','Other'].map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div className="form-group"><label className="form-label">Insurance Info</label><input className="form-input" value={insurance} onChange={e => setInsurance(e.target.value)} placeholder="Policy / TPA" /></div>
          </div>
          <h3 style={{ marginBottom: 16, fontWeight: 600 }}>Line Items</h3>
          {items.map((item, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: 12, marginBottom: 12, alignItems: 'end' }}>
              <div className="form-group">{i === 0 && <label className="form-label">Description</label>}<input className="form-input" value={item.description} onChange={e => updateItem(i, 'description', e.target.value)} /></div>
              <div className="form-group">{i === 0 && <label className="form-label">Category</label>}
                <select className="form-input" value={item.category} onChange={e => updateItem(i, 'category', e.target.value)}>
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">{i === 0 && <label className="form-label">Amount (₹)</label>}<input type="number" className="form-input" value={item.amount} onChange={e => updateItem(i, 'amount', e.target.value)} /></div>
              <button type="button" onClick={() => removeItem(i)} style={{ padding: '10px 14px', background: '#fee2e2', border: 'none', borderRadius: 8, cursor: 'pointer', color: '#dc2626', fontWeight: 700 }}>✕</button>
            </div>
          ))}
          <Button type="button" variant="secondary" size="sm" onClick={addItem}>+ Add Line Item</Button>
          <div style={{ marginTop: 24, padding: 16, background: '#f8fafc', borderRadius: 8, textAlign: 'right', fontSize: 18, fontWeight: 700 }}>
            Total: ₹{total.toFixed(2)}
          </div>
          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate('/billing')}>Cancel</Button>
            <Button type="submit" variant="primary">Generate Invoice</Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
export default InvoiceForm
