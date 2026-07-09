import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'

const MEDICINES = ['Paracetamol 500mg', 'Amlodipine 5mg', 'Metformin 500mg', 'Amoxicillin 250mg', 'Aspirin 75mg']
const PRICES    = { 'Paracetamol 500mg': 2, 'Amlodipine 5mg': 8, 'Metformin 500mg': 5, 'Amoxicillin 250mg': 12, 'Aspirin 75mg': 1.5 }

function MedicineSalesForm() {
  const navigate = useNavigate()
  const [patient, setPatient] = useState('')
  const [date, setDate]       = useState('')
  const [items, setItems]     = useState([{ medicine: '', qty: 1, price: 0 }])

  const updateItem = (i, field, value) => {
    const updated = [...items]
    updated[i][field] = value
    if (field === 'medicine') updated[i].price = PRICES[value] || 0
    setItems(updated)
  }
  const addItem    = () => setItems([...items, { medicine: '', qty: 1, price: 0 }])
  const removeItem = (i) => setItems(items.filter((_, idx) => idx !== i))
  const total      = items.reduce((sum, it) => sum + (it.price * it.qty), 0)
  const handleSubmit = e => { e.preventDefault(); navigate('/pharmacy/medicines') }

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Medicine Sale</h1><p className="page-subtitle">Dispense medicines to patient</p></div>
        <Button variant="secondary" onClick={() => navigate('/pharmacy/medicines')}>← Back</Button>
      </div>
      <div className="section-card" style={{ padding: 24 }}>
        <form onSubmit={handleSubmit}>
          <div className="form-grid" style={{ marginBottom: 24 }}>
            <div className="form-group"><label className="form-label">Patient *</label><input className="form-input" value={patient} onChange={e => setPatient(e.target.value)} placeholder="Patient name" /></div>
            <div className="form-group"><label className="form-label">Date *</label><input type="date" className="form-input" value={date} onChange={e => setDate(e.target.value)} /></div>
          </div>
          <h3 style={{ marginBottom: 16, fontWeight: 600 }}>Medicines</h3>
          {items.map((item, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: 12, marginBottom: 12, alignItems: 'end' }}>
              <div className="form-group">
                {i === 0 && <label className="form-label">Medicine</label>}
                <select className="form-input" value={item.medicine} onChange={e => updateItem(i, 'medicine', e.target.value)}>
                  <option value="">Select medicine</option>
                  {MEDICINES.map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div className="form-group">
                {i === 0 && <label className="form-label">Qty</label>}
                <input type="number" min="1" className="form-input" value={item.qty} onChange={e => updateItem(i, 'qty', Number(e.target.value))} />
              </div>
              <div className="form-group">
                {i === 0 && <label className="form-label">Amount</label>}
                <input className="form-input" readOnly value={`₹${(item.price * item.qty).toFixed(2)}`} />
              </div>
              <button type="button" onClick={() => removeItem(i)} style={{ padding: '10px 14px', background: '#fee2e2', border: 'none', borderRadius: 8, cursor: 'pointer', color: '#dc2626', fontWeight: 700 }}>✕</button>
            </div>
          ))}
          <Button type="button" variant="secondary" size="sm" onClick={addItem}>+ Add Medicine</Button>
          <div style={{ marginTop: 24, padding: 16, background: '#f8fafc', borderRadius: 8, textAlign: 'right', fontSize: 18, fontWeight: 700 }}>
            Total: ₹{total.toFixed(2)}
          </div>
          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate('/pharmacy/medicines')}>Cancel</Button>
            <Button type="submit" variant="primary">Confirm Sale</Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
export default MedicineSalesForm
