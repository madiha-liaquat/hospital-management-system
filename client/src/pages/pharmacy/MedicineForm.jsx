import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'

const EMPTY = { name: '', category: '', stock: '', unitPrice: '', expiryDate: '', supplier: '' }
const DUMMY  = { name: 'Amlodipine 5mg', category: 'Cardiac', stock: '120', unitPrice: '8', expiryDate: '2025-08-15', supplier: 'PharmaPlus' }

function MedicineForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = Boolean(id)
  const [form, setForm] = useState(isEditing ? DUMMY : EMPTY)
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = e => { e.preventDefault(); navigate('/pharmacy/medicines') }

  const fields = [
    { name: 'name',       label: 'Medicine Name *', type: 'text'   },
    { name: 'stock',      label: 'Stock Qty *',      type: 'number' },
    { name: 'unitPrice',  label: 'Unit Price (₹) *', type: 'number' },
    { name: 'expiryDate', label: 'Expiry Date',      type: 'date'   },
    { name: 'supplier',   label: 'Supplier',         type: 'text'   },
  ]

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">{isEditing ? 'Edit Medicine' : 'Add Medicine'}</h1></div>
        <Button variant="secondary" onClick={() => navigate('/pharmacy/medicines')}>← Back</Button>
      </div>
      <div className="section-card" style={{ padding: 24 }}>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {fields.map(f => (
              <div className="form-group" key={f.name}>
                <label className="form-label">{f.label}</label>
                <input type={f.type} name={f.name} className="form-input" value={form[f.name]} onChange={handleChange} />
              </div>
            ))}
            <div className="form-group">
              <label className="form-label">Category</label>
              <select name="category" className="form-input" value={form.category} onChange={handleChange}>
                <option value="">Select category</option>
                {['Analgesic','Antibiotic','Cardiac','Diabetic','Vitamins','Antacid','Other'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate('/pharmacy/medicines')}>Cancel</Button>
            <Button type="submit" variant="primary">{isEditing ? 'Update' : 'Save Medicine'}</Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
export default MedicineForm
