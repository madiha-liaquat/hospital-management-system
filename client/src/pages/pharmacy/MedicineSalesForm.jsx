import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import pharmacyService from '../../services/pharmacyService'
import patientService from '../../services/patientService'

const EMPTY_ITEM = { medicineId: '', quantity: 1 }

function MedicineSalesForm() {
  const navigate = useNavigate()
  const [medicines, setMedicines] = useState([])
  const [patients, setPatients]   = useState([])
  const [patientId, setPatientId] = useState('')
  const [date, setDate]           = useState(new Date().toISOString().slice(0, 10))
  const [items, setItems]         = useState([{ ...EMPTY_ITEM }])
  const [loading, setLoading]     = useState(true)
  const [saving, setSaving]       = useState(false)
  const [apiError, setApiError]   = useState('')

  useEffect(() => {
    Promise.all([pharmacyService.getMedicines(), patientService.getAll()])
      .then(([mRes, pRes]) => { setMedicines(mRes.data.data); setPatients(pRes.data.data) })
      .catch(() => setApiError('Could not load form data.'))
      .finally(() => setLoading(false))
  }, [])

  const medicineById = (id) => medicines.find((m) => String(m.id) === String(id))

  const updateItem = (i, field, value) => {
    const updated = [...items]
    updated[i] = { ...updated[i], [field]: value }
    setItems(updated)
  }
  const addItem    = () => setItems([...items, { ...EMPTY_ITEM }])
  const removeItem = (i) => setItems(items.filter((_, idx) => idx !== i))

  const lineTotal = (item) => {
    const med = medicineById(item.medicineId)
    return med ? Number(med.unitPrice) * Number(item.quantity || 0) : 0
  }
  const total = items.reduce((sum, it) => sum + lineTotal(it), 0)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validItems = items.filter((it) => it.medicineId && Number(it.quantity) > 0)
    if (validItems.length === 0) {
      setApiError('Add at least one medicine with a valid quantity.')
      return
    }

    setSaving(true)
    setApiError('')
    try {
      await pharmacyService.createSale({
        patientId: patientId || null,
        date,
        items: validItems.map((it) => ({ medicineId: it.medicineId, quantity: Number(it.quantity) })),
      })
      navigate('/pharmacy/medicines')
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
        <div><h1 className="page-title">Medicine Sale</h1><p className="page-subtitle">Dispense medicines to patient</p></div>
        <Button variant="secondary" onClick={() => navigate('/pharmacy/medicines')}>← Back</Button>
      </div>
      <div className="section-card" style={{ padding: 24 }}>
        {apiError && <p className="form-error">{apiError}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid" style={{ marginBottom: 24 }}>
            <div className="form-group">
              <label className="form-label">Patient</label>
              <select className="form-input" value={patientId} onChange={(e) => setPatientId(e.target.value)}>
                <option value="">Walk-in (no patient record)</option>
                {patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Date *</label>
              <input type="date" className="form-input" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
          </div>

          <h3 style={{ marginBottom: 16, fontWeight: 600 }}>Medicines</h3>
          {items.map((item, i) => {
            const med = medicineById(item.medicineId)
            return (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: 12, marginBottom: 12, alignItems: 'end' }}>
                <div className="form-group">
                  {i === 0 && <label className="form-label">Medicine</label>}
                  <select className="form-input" value={item.medicineId} onChange={(e) => updateItem(i, 'medicineId', e.target.value)}>
                    <option value="">Select medicine</option>
                    {medicines.map((m) => <option key={m.id} value={m.id}>{m.name} (Stock: {m.stockQty})</option>)}
                  </select>
                </div>
                <div className="form-group">
                  {i === 0 && <label className="form-label">Qty</label>}
                  <input type="number" min="1" max={med?.stockQty || undefined} className="form-input" value={item.quantity} onChange={(e) => updateItem(i, 'quantity', e.target.value)} />
                </div>
                <div className="form-group">
                  {i === 0 && <label className="form-label">Amount</label>}
                  <input className="form-input" readOnly value={`Rs. ${lineTotal(item).toFixed(2)}`} />
                </div>
                <button type="button" onClick={() => removeItem(i)} style={{ padding: '10px 14px', background: '#fee2e2', border: 'none', borderRadius: 8, cursor: 'pointer', color: '#dc2626', fontWeight: 700 }}>✕</button>
              </div>
            )
          })}
          <Button type="button" variant="secondary" size="sm" onClick={addItem}>+ Add Medicine</Button>

          <div style={{ marginTop: 24, padding: 16, background: '#f8fafc', borderRadius: 8, textAlign: 'right', fontSize: 18, fontWeight: 700 }}>
            Total: Rs. {total.toFixed(2)}
          </div>

          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate('/pharmacy/medicines')}>Cancel</Button>
            <Button type="submit" variant="primary" disabled={saving}>{saving ? 'Saving…' : 'Confirm Sale'}</Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
export default MedicineSalesForm
