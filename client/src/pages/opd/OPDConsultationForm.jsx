import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import opdService from '../../services/opdService'
import patientService from '../../services/patientService'
import doctorService from '../../services/doctorService'

const EMPTY_RX = { medicineName: '', dosage: '', frequency: '', duration: '' }
const EMPTY = {
  patientId: '', doctorId: '', date: '', followUpDate: '',
  bp: '', temp: '', weight: '', diagnosis: '', notes: '',
  prescriptions: [{ ...EMPTY_RX }],
}

function OPDConsultationForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = Boolean(id)

  const [form, setForm]         = useState(EMPTY)
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors]   = useState([])
  const [errors, setErrors]     = useState({})
  const [loading, setLoading]   = useState(true)
  const [saving, setSaving]     = useState(false)
  const [apiError, setApiError] = useState('')

  useEffect(() => {
    const loadLookups = Promise.all([patientService.getAll(), doctorService.getAll()])
      .then(([pRes, dRes]) => { setPatients(pRes.data.data); setDoctors(dRes.data.data) })

    const loadVisit = isEditing
      ? opdService.getById(id).then((res) => {
          const v = res.data.data
          setForm({
            patientId: v.patientId, doctorId: v.doctorId, date: v.date, followUpDate: v.followUpDate || '',
            bp: v.vitals?.bp || '', temp: v.vitals?.temp || '', weight: v.vitals?.weight || '',
            diagnosis: v.diagnosis || '', notes: v.notes || '',
            prescriptions: v.prescriptions?.length ? v.prescriptions : [{ ...EMPTY_RX }],
          })
        })
      : Promise.resolve()

    Promise.all([loadLookups, loadVisit])
      .catch(() => setApiError('Could not load form data.'))
      .finally(() => setLoading(false))
  }, [id, isEditing])

  const handleChange   = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleRxChange = (i, e) => {
    const rxs = [...form.prescriptions]
    rxs[i] = { ...rxs[i], [e.target.name]: e.target.value }
    setForm({ ...form, prescriptions: rxs })
  }
  const addRx = () => setForm({ ...form, prescriptions: [...form.prescriptions, { ...EMPTY_RX }] })

  const validate = () => {
    const newErrors = {}
    if (!form.patientId) newErrors.patientId = 'Patient is required'
    if (!form.doctorId)  newErrors.doctorId  = 'Doctor is required'
    if (!form.date)      newErrors.date      = 'Date is required'
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }

    setSaving(true)
    setApiError('')
    const payload = {
      patientId: form.patientId, doctorId: form.doctorId, date: form.date, followUpDate: form.followUpDate || null,
      vitals: { bp: form.bp, temp: form.temp, weight: form.weight },
      diagnosis: form.diagnosis, notes: form.notes, prescriptions: form.prescriptions,
    }
    try {
      if (isEditing) await opdService.update(id, payload)
      else           await opdService.create(payload)
      navigate('/opd')
    } catch (err) {
      setApiError(err.response?.data?.message || 'Something went wrong while saving.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <DashboardLayout><p className="page-subtitle">Loading form…</p></DashboardLayout>
  }

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">{isEditing ? 'Edit Consultation' : 'New OPD Consultation'}</h1></div>
        <Button variant="secondary" onClick={() => navigate('/opd')}>Back</Button>
      </div>
      <div className="section-card" style={{ padding: 24 }}>
        {apiError && <p className="form-error">{apiError}</p>}

        <form onSubmit={handleSubmit}>
          <h3 style={{ marginBottom: 16, fontWeight: 600 }}>Patient and Doctor</h3>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Patient *</label>
              <select name="patientId" className={`form-input${errors.patientId ? ' form-input--error' : ''}`} value={form.patientId} onChange={handleChange}>
                <option value="">Select patient</option>
                {patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              {errors.patientId && <p className="form-error-text">{errors.patientId}</p>}
            </div>
            <div className="form-group">
              <label className="form-label">Doctor *</label>
              <select name="doctorId" className={`form-input${errors.doctorId ? ' form-input--error' : ''}`} value={form.doctorId} onChange={handleChange}>
                <option value="">Select doctor</option>
                {doctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
              {errors.doctorId && <p className="form-error-text">{errors.doctorId}</p>}
            </div>
            <div className="form-group">
              <label className="form-label">Date *</label>
              <input type="date" name="date" className={`form-input${errors.date ? ' form-input--error' : ''}`} value={form.date} onChange={handleChange} />
              {errors.date && <p className="form-error-text">{errors.date}</p>}
            </div>
            <div className="form-group">
              <label className="form-label">Follow-up Date</label>
              <input type="date" name="followUpDate" className="form-input" value={form.followUpDate} onChange={handleChange} />
            </div>
          </div>

          <h3 style={{ margin: '20px 0 16px', fontWeight: 600 }}>Vitals</h3>
          <div className="form-grid">
            <div className="form-group"><label className="form-label">BP (mmHg)</label><input name="bp" className="form-input" placeholder="120/80" value={form.bp} onChange={handleChange} /></div>
            <div className="form-group"><label className="form-label">Temp (°F)</label><input name="temp" className="form-input" placeholder="98.6" value={form.temp} onChange={handleChange} /></div>
            <div className="form-group"><label className="form-label">Weight (kg)</label><input name="weight" className="form-input" placeholder="70" value={form.weight} onChange={handleChange} /></div>
          </div>

          <div className="form-group form-group--full" style={{ marginBottom: 20, marginTop: 16 }}>
            <label className="form-label">Diagnosis</label>
            <textarea name="diagnosis" className="form-input form-textarea" rows={2} value={form.diagnosis} onChange={handleChange} />
          </div>
          <div className="form-group form-group--full" style={{ marginBottom: 20 }}>
            <label className="form-label">Notes</label>
            <textarea name="notes" className="form-input form-textarea" rows={2} value={form.notes} onChange={handleChange} />
          </div>

          <h3 style={{ margin: '0 0 16px', fontWeight: 600 }}>Prescription</h3>
          {form.prescriptions.map((rx, i) => (
            <div key={i} className="form-grid" style={{ borderBottom: '1px dashed #e2e8f0', paddingBottom: 12, marginBottom: 12 }}>
              <div className="form-group"><label className="form-label">Medicine</label><input name="medicineName" className="form-input" value={rx.medicineName} onChange={(e) => handleRxChange(i, e)} /></div>
              <div className="form-group"><label className="form-label">Dosage</label><input name="dosage" className="form-input" placeholder="500mg" value={rx.dosage} onChange={(e) => handleRxChange(i, e)} /></div>
              <div className="form-group"><label className="form-label">Frequency</label><input name="frequency" className="form-input" placeholder="Twice daily" value={rx.frequency} onChange={(e) => handleRxChange(i, e)} /></div>
              <div className="form-group"><label className="form-label">Duration</label><input name="duration" className="form-input" placeholder="7 days" value={rx.duration} onChange={(e) => handleRxChange(i, e)} /></div>
            </div>
          ))}
          <Button type="button" variant="secondary" size="sm" onClick={addRx}>+ Add Medicine</Button>

          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate('/opd')}>Cancel</Button>
            <Button type="submit" variant="primary" disabled={saving}>{saving ? 'Saving…' : 'Save Consultation'}</Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
export default OPDConsultationForm
