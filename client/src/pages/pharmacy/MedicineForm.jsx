import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import pharmacyService from '../../services/pharmacyService'

const EMPTY = { name: '', category: '', stockQty: '', unitPrice: '', expiryDate: '', supplier: '' }

function MedicineForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = Boolean(id)

  const [form, setForm]         = useState(EMPTY)
  const [errors, setErrors]     = useState({})
  const [loading, setLoading]   = useState(isEditing)
  const [saving, setSaving]     = useState(false)
  const [apiError, setApiError] = useState('')

  useEffect(() => {
    if (!isEditing) return
    pharmacyService.getMedicineById(id)
      .then((res) => setForm(res.data.data))
      .catch(() => setApiError('Could not load medicine record.'))
      .finally(() => setLoading(false))
  }, [id, isEditing])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name?.trim()) newErrors.name = 'Medicine name is required'
    if (form.stockQty === '' || form.stockQty == null) newErrors.stockQty = 'Stock quantity is required'
    if (form.unitPrice === '' || form.unitPrice == null) newErrors.unitPrice = 'Unit price is required'
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }

    setSaving(true)
    setApiError('')
    try {
      if (isEditing) await pharmacyService.updateMedicine(id, form)
      else           await pharmacyService.createMedicine(form)
      navigate('/pharmacy/medicines')
    } catch (err) {
      setApiError(err.response?.data?.message || 'Something went wrong while saving.')
    } finally {
      setSaving(false)
    }
  }

  const fields = [
    { name: 'name',       label: 'Medicine Name *',   type: 'text'   },
    { name: 'stockQty',   label: 'Stock Qty *',       type: 'number' },
    { name: 'unitPrice',  label: 'Unit Price (Rs.) *', type: 'number' },
    { name: 'expiryDate', label: 'Expiry Date',       type: 'date'   },
    { name: 'supplier',   label: 'Supplier',          type: 'text'   },
  ]

  if (loading) return <DashboardLayout><p className="page-subtitle">Loading medicine record…</p></DashboardLayout>

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">{isEditing ? 'Edit Medicine' : 'Add Medicine'}</h1></div>
        <Button variant="secondary" onClick={() => navigate('/pharmacy/medicines')}>← Back</Button>
      </div>
      <div className="section-card" style={{ padding: 24 }}>
        {apiError && <p className="form-error">{apiError}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {fields.map((f) => (
              <div className="form-group" key={f.name}>
                <label className="form-label">{f.label}</label>
                <input
                  type={f.type}
                  name={f.name}
                  className={`form-input${errors[f.name] ? ' form-input--error' : ''}`}
                  value={form[f.name] ?? ''}
                  onChange={handleChange}
                />
                {errors[f.name] && <p className="form-error-text">{errors[f.name]}</p>}
              </div>
            ))}
            <div className="form-group">
              <label className="form-label">Category</label>
              <select name="category" className="form-input" value={form.category ?? ''} onChange={handleChange}>
                <option value="">Select category</option>
                {['Analgesic', 'Antibiotic', 'Cardiac', 'Diabetic', 'Vitamins', 'Antacid', 'Other'].map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate('/pharmacy/medicines')}>Cancel</Button>
            <Button type="submit" variant="primary" disabled={saving}>{saving ? 'Saving…' : isEditing ? 'Update' : 'Save Medicine'}</Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
export default MedicineForm
