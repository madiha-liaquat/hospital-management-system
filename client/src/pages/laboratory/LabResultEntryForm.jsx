import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'

const DUMMY = { id: 'LAB001', patient: 'Rohan Mehta', doctor: 'Dr. Sharma', testName: 'CBC', sampleType: 'Blood', date: '2024-07-01', result: '', status: 'Pending' }

function LabResultEntryForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(DUMMY)
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = e => { e.preventDefault(); navigate('/lab') }

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">{form.status === 'Completed' ? 'View Result' : 'Enter Lab Result'}</h1><p className="page-subtitle">Lab ID: {id}</p></div>
        <Button variant="secondary" onClick={() => navigate('/lab')}>← Back</Button>
      </div>
      <div className="section-card" style={{ padding: 24 }}>
        <div className="profile-details-grid" style={{ marginBottom: 24 }}>
          {[['Patient', form.patient], ['Doctor', form.doctor], ['Test', form.testName], ['Sample', form.sampleType], ['Date', form.date], ['Status', form.status]].map(([label, value]) => (
            <div className="detail-item" key={label}><span className="detail-label">{label}</span><span className="detail-value">{value}</span></div>
          ))}
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group form-group--full" style={{ marginBottom: 16 }}>
            <label className="form-label">Result *</label>
            <textarea name="result" className="form-input form-textarea" rows={6} value={form.result} onChange={handleChange} placeholder="Enter test result values and interpretation…" />
          </div>
          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate('/lab')}>Cancel</Button>
            <Button type="submit" variant="primary">Save Result</Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
export default LabResultEntryForm
