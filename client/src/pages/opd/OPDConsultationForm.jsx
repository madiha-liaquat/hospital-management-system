import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'

const EMPTY_RX = { medicine: '', dosage: '', frequency: '', duration: '' }
const EMPTY = { patient: '', doctor: '', date: '', followUpDate: '', bp: '', temp: '', weight: '', diagnosis: '', notes: '', prescriptions: [{ ...EMPTY_RX }] }

function OPDConsultationForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = Boolean(id)
  const [form, setForm] = useState(EMPTY)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const handleRxChange = (i, e) => {
    const rxs = [...form.prescriptions]
    rxs[i][e.target.name] = e.target.value
    setForm({ ...form, prescriptions: rxs })
  }
  const addRx = () => setForm({ ...form, prescriptions: [...form.prescriptions, { ...EMPTY_RX }] })
  const handleSubmit = e => { e.preventDefault(); navigate('/opd') }

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">{isEditing ? 'Edit Consultation' : 'New OPD Consultation'}</h1></div>
        <Button variant="secondary" onClick={() => navigate('/opd')}>Back</Button>
      </div>
      <div className="section-card" style={{ padding: 24 }}>
        <form onSubmit={handleSubmit}>
          <h3 style={{ marginBottom: 16, fontWeight: 600 }}>Patient and Doctor</h3>
          <div className="form-grid">
            <div className="form-group"><label className="form-label">Patient</label><input name="patient" className="form-input" value={form.patient} onChange={handleChange} /></div>
            <div className="form-group"><label className="form-label">Doctor</label><input name="doctor" className="form-input" value={form.doctor} onChange={handleChange} /></div>
            <div className="form-group"><label className="form-label">Date</label><input type="date" name="date" className="form-input" value={form.date} onChange={handleChange} /></div>
            <div className="form-group"><label className="form-label">Follow-up Date</label><input type="date" name="followUpDate" className="form-input" value={form.followUpDate} onChange={handleChange} /></div>
          </div>
          <h3 style={{ margin: '20px 0 16px', fontWeight: 600 }}>Vitals</h3>
          <div className="form-grid">
            <div className="form-group"><label className="form-label">BP (mmHg)</label><input name="bp" className="form-input" placeholder="120/80" value={form.bp} onChange={handleChange} /></div>
            <div className="form-group"><label className="form-label">Temp (F)</label><input name="temp" className="form-input" placeholder="98.6" value={form.temp} onChange={handleChange} /></div>
            <div className="form-group"><label className="form-label">Weight (kg)</label><input name="weight" className="form-input" placeholder="70" value={form.weight} onChange={handleChange} /></div>
          </div>
          <div className="form-group form-group--full" style={{ marginBottom: 20 }}>
            <label className="form-label">Diagnosis</label>
            <textarea name="diagnosis" className="form-input form-textarea" rows={2} value={form.diagnosis} onChange={handleChange} />
          </div>
          <h3 style={{ margin: '0 0 16px', fontWeight: 600 }}>Prescription</h3>
          {form.prescriptions.map((rx, i) => (
            <div key={i} className="form-grid" style={{ borderBottom: '1px dashed #e2e8f0', paddingBottom: 12, marginBottom: 12 }}>
              <div className="form-group"><label className="form-label">Medicine</label><input name="medicine" className="form-input" value={rx.medicine} onChange={e => handleRxChange(i, e)} /></div>
              <div className="form-group"><label className="form-label">Dosage</label><input name="dosage" className="form-input" placeholder="500mg" value={rx.dosage} onChange={e => handleRxChange(i, e)} /></div>
              <div className="form-group"><label className="form-label">Frequency</label><input name="frequency" className="form-input" placeholder="Twice daily" value={rx.frequency} onChange={e => handleRxChange(i, e)} /></div>
              <div className="form-group"><label className="form-label">Duration</label><input name="duration" className="form-input" placeholder="7 days" value={rx.duration} onChange={e => handleRxChange(i, e)} /></div>
            </div>
          ))}
          <Button type="button" variant="secondary" size="sm" onClick={addRx}>+ Add Medicine</Button>
          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate('/opd')}>Cancel</Button>
            <Button type="submit" variant="primary">Save Consultation</Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
export default OPDConsultationForm
