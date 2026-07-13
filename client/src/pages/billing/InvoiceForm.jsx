import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import billingService from '../../services/billingService'
import patientService from '../../services/patientService'

const CATEGORIES = ['Consultation', 'Lab Test', 'Medicine', 'Room Charges', 'Other']

function InvoiceForm() {
  const navigate = useNavigate()
  const [patients, setPatients]   = useState([])
  const [patientId, setPatientId] = useState('')
  const [date, setDate]           = useState(new Date().toISOString().slice(0, 10))
  const [payment, setPayment]     = useState('Cash')
  const [insurance, setInsurance] = useState('')
  const [paidAmount, setPaidAmount] = useState('')
  const [items, setItems]         = useState([{ description: '', category: 'Consultation', amount: '' }])
  const [loading, setLoading]     = useState(true)
  const [saving, setSaving]       = useState(false)
  const [apiError, setApiError]   = useState('')

  useEffect(() => {
    patientService.getAll()
      .then((res) => setPatients(res.data.data))
      .catch(() => setApiError('Could not load patients.'))
      .finally(() => setLoading(false))
  }, [])

  const updateItem = (i, field, value) => { const u = [...items]; u[i][field] = value; setItems(u) }
  const addItem    = () => setItems([...items, { description: '', category: 'Consultation', amount: '' }])
  const removeItem = (i) => setItems(items.filter((_, idx) => idx !== i))
  const total       = items.reduce((sum, it) => sum + (parseFloat(it.amount) || 0), 0)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!patientId) { setApiError('Patient is required.'); return }
    const validItems = items.filter((it) => it.description?.trim() && it.amount)
    if (validItems.length === 0) { setApiError('Add at least one line item with a description and amount.'); return }

    setSaving(true)
    setApiError('')
    try {
      await billingService.create({
        patientId, date, paymentMethod: payment, insuranceInfo: insurance,
        paidAmount: paidAmount || 0, items: validItems,
      })
      navigate('/billing')
    } catch (err) {
      setApiError(err.response?.data?.message || 'Something went wrong while saving.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <DashboardLayout><p className="page-subtitle">Loading form…</p></DashboardLayout>

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Generate Invoice</h1></div>
        <Button variant="secondary" onClick={() => navigate('/billing')}>← Back</Button>
      </div>
      <div className="section-card" style={{ padding: 24 }}>
        {apiError && <p className="form-error">{apiError}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid" style={{ marginBottom: 24 }}>
            <div className="form-group">
              <label className="form-label">Patient *</label>
              <select className="form-input" value={patientId} onChange={(e) => setPatientId(e.target.value)}>
                <option value="">Select patient</option>
                {patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
            <div className="form-group"><label className="form-label">Date *</label><input type="date" className="form-input" value={date} onChange={(e) => setDate(e.target.value)} /></div>
            <div className="form-group">
              <label className="form-label">Payment Method</label>
              <select className="form-input" value={payment} onChange={(e) => setPayment(e.target.value)}>
                {['Cash', 'Card', 'UPI', 'Insurance', 'Other'].map((p) => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div className="form-group"><label className="form-label">Insurance Info</label><input className="form-input" value={insurance} onChange={(e) => setInsurance(e.target.value)} placeholder="Policy / TPA" /></div>
            <div className="form-group"><label className="form-label">Amount Paid Now</label><input type="number" className="form-input" value={paidAmount} onChange={(e) => setPaidAmount(e.target.value)} placeholder="0" /></div>
          </div>

          <h3 style={{ marginBottom: 16, fontWeight: 600 }}>Line Items</h3>
          {items.map((item, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: 12, marginBottom: 12, alignItems: 'end' }}>
              <div className="form-group">{i === 0 && <label className="form-label">Description</label>}<input className="form-input" value={item.description} onChange={(e) => updateItem(i, 'description', e.target.value)} /></div>
              <div className="form-group">{i === 0 && <label className="form-label">Category</label>}
                <select className="form-input" value={item.category} onChange={(e) => updateItem(i, 'category', e.target.value)}>
                  {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">{i === 0 && <label className="form-label">Amount (Rs.)</label>}<input type="number" className="form-input" value={item.amount} onChange={(e) => updateItem(i, 'amount', e.target.value)} /></div>
              <button type="button" onClick={() => removeItem(i)} style={{ padding: '10px 14px', background: '#fee2e2', border: 'none', borderRadius: 8, cursor: 'pointer', color: '#dc2626', fontWeight: 700 }}>✕</button>
            </div>
          ))}
          <Button type="button" variant="secondary" size="sm" onClick={addItem}>+ Add Line Item</Button>

          <div style={{ marginTop: 24, padding: 16, background: '#f8fafc', borderRadius: 8, textAlign: 'right', fontSize: 18, fontWeight: 700 }}>
            Total: Rs. {total.toFixed(2)}
          </div>

          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate('/billing')}>Cancel</Button>
            <Button type="submit" variant="primary" disabled={saving}>{saving ? 'Generating…' : 'Generate Invoice'}</Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
export default InvoiceForm
