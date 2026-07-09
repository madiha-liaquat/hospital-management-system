import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'

const EMPTY = { patient: '', doctor: '', ward: '', bedNo: '', admissionDate: '', diagnosis: '', treatmentPlan: '' }

function IPDAdmissionForm() {
  const navigate = useNavigate()
  const [form, setForm] = useState(EMPTY)
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = e => { e.preventDefault(); navigate('/ipd') }

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Admit Patient</h1><p className="page-subtitle">New IPD admission</p></div>
        <Button variant="secondary" onClick={() => navigate('/ipd')}>← Back</Button>
      </div>
      <div className="section-card" style={{ padding: 24 }}>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group"><label className="form-label">Patient *</label><input name="patient" className="form-input" value={form.patient} onChange={handleChange} placeholder="Patient name" /></div>
            <div className="form-group"><label className="form-label">Admitting Doctor *</label><input name="doctor" className="form-input" value={form.doctor} onChange={handleChange} placeholder="Doctor name" /></div>
            <div className="form-group"><label className="form-label">Ward</label>
              <select name="ward" className="form-input" value={form.ward} onChange={handleChange}>
                <option value="">Select ward</option>
                {['General', 'ICU', 'Maternity', 'Pediatric', 'Surgical'].map(w => <option key={w}>{w}</option>)}
              </select>
            </div>
            <div className="form-group"><label className="form-label">Bed No.</label><input name="bedNo" className="form-input" value={form.bedNo} onChange={handleChange} placeholder="e.g. B-04" /></div>
            <div className="form-group"><label className="form-label">Admission Date *</label><input type="date" name="admissionDate" className="form-input" value={form.admissionDate} onChange={handleChange} /></div>
          </div>
          <div className="form-group form-group--full" style={{ marginBottom: 16 }}>
            <label className="form-label">Diagnosis</label>
            <textarea name="diagnosis" className="form-input form-textarea" rows={2} value={form.diagnosis} onChange={handleChange} />
          </div>
          <div className="form-group form-group--full">
            <label className="form-label">Treatment Plan</label>
            <textarea name="treatmentPlan" className="form-input form-textarea" rows={3} value={form.treatmentPlan} onChange={handleChange} />
          </div>
          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate('/ipd')}>Cancel</Button>
            <Button type="submit" variant="primary">Admit Patient</Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
export default IPDAdmissionForm
