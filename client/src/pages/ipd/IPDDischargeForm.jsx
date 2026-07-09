import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'

const DUMMY = { patient: 'Sunita Patel', doctor: 'Dr. Sharma', ward: 'General', bedNo: 'B-01', admissionDate: '2024-06-20', diagnosis: 'Diabetic management', dischargeDate: '', dischargeNotes: '', totalDays: 11, dailyCharge: 1500 }

function IPDDischargeForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(DUMMY)
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = e => { e.preventDefault(); navigate('/ipd') }

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Discharge Patient</h1><p className="page-subtitle">IPD ID: {id}</p></div>
        <Button variant="secondary" onClick={() => navigate('/ipd')}>← Back</Button>
      </div>
      <div className="section-card" style={{ padding: 24 }}>
        <div className="profile-details-grid" style={{ marginBottom: 24 }}>
          {[['Patient', form.patient], ['Doctor', form.doctor], ['Ward / Bed', `${form.ward} — ${form.bedNo}`], ['Admission Date', form.admissionDate], ['Diagnosis', form.diagnosis], ['Days Admitted', form.totalDays]].map(([label, value]) => (
            <div className="detail-item" key={label}><span className="detail-label">{label}</span><span className="detail-value">{value}</span></div>
          ))}
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group"><label className="form-label">Discharge Date *</label><input type="date" name="dischargeDate" className="form-input" value={form.dischargeDate} onChange={handleChange} /></div>
            <div className="form-group"><label className="form-label">Total Bed Charges</label><input className="form-input" readOnly value={`₹${form.totalDays * form.dailyCharge}`} /></div>
            <div className="form-group form-group--full"><label className="form-label">Discharge Notes / Instructions</label><textarea name="dischargeNotes" className="form-input form-textarea" rows={4} value={form.dischargeNotes} onChange={handleChange} /></div>
          </div>
          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate('/ipd')}>Cancel</Button>
            <Button type="submit" variant="danger">Confirm Discharge</Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
export default IPDDischargeForm
