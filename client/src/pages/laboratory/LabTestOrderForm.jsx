import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'

const TESTS   = ['CBC','Blood Glucose (Fasting)','Blood Glucose (PP)','HbA1c','Lipid Profile','Liver Function Test','Kidney Function Test','Urine R/E','Thyroid Profile','ECG']
const SAMPLES = ['Blood','Urine','Stool','Swab','Sputum']

function LabTestOrderForm() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ patient: '', doctor: '', testName: '', sampleType: '', date: '', notes: '' })
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = e => { e.preventDefault(); navigate('/lab') }

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Order Lab Test</h1></div>
        <Button variant="secondary" onClick={() => navigate('/lab')}>← Back</Button>
      </div>
      <div className="section-card" style={{ padding: 24 }}>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group"><label className="form-label">Patient *</label><input name="patient" className="form-input" value={form.patient} onChange={handleChange} /></div>
            <div className="form-group"><label className="form-label">Referring Doctor *</label><input name="doctor" className="form-input" value={form.doctor} onChange={handleChange} /></div>
            <div className="form-group">
              <label className="form-label">Test *</label>
              <select name="testName" className="form-input" value={form.testName} onChange={handleChange}>
                <option value="">Select test</option>
                {TESTS.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Sample Type *</label>
              <select name="sampleType" className="form-input" value={form.sampleType} onChange={handleChange}>
                <option value="">Select sample</option>
                {SAMPLES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group"><label className="form-label">Date *</label><input type="date" name="date" className="form-input" value={form.date} onChange={handleChange} /></div>
            <div className="form-group form-group--full"><label className="form-label">Notes</label><textarea name="notes" className="form-input form-textarea" rows={3} value={form.notes} onChange={handleChange} /></div>
          </div>
          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate('/lab')}>Cancel</Button>
            <Button type="submit" variant="primary">Order Test</Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
export default LabTestOrderForm
