import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import appointmentService from '../../services/appointmentService'
import patientService from '../../services/patientService'
import doctorService from '../../services/doctorService'

const EMPTY_FORM = { patientId: '', doctorId: '', date: '', time: '', status: 'pending', reason: '' }

function AppointmentForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = Boolean(id)

  const [formData, setFormData] = useState(EMPTY_FORM)
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors]   = useState([])
  const [errors, setErrors]     = useState({})
  const [loading, setLoading]   = useState(true)
  const [saving, setSaving]     = useState(false)
  const [apiError, setApiError] = useState('')

  useEffect(() => {
    const loadLookups = Promise.all([patientService.getAll(), doctorService.getAll()])
      .then(([pRes, dRes]) => {
        setPatients(pRes.data.data)
        setDoctors(dRes.data.data)
      })

    const loadAppointment = isEditing
      ? appointmentService.getById(id).then((res) => {
          const a = res.data.data
          setFormData({
            patientId: a.patientId, doctorId: a.doctorId,
            date: a.date, time: a.time, status: a.status, reason: a.reason || '',
          })
        })
      : Promise.resolve()

    Promise.all([loadLookups, loadAppointment])
      .catch(() => setApiError('Could not load form data.'))
      .finally(() => setLoading(false))
  }, [id, isEditing])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.patientId) newErrors.patientId = 'Patient is required'
    if (!formData.doctorId)  newErrors.doctorId  = 'Doctor is required'
    if (!formData.date)      newErrors.date      = 'Date is required'
    if (!formData.time)      newErrors.time      = 'Time is required'
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }

    setSaving(true)
    setApiError('')
    try {
      if (isEditing) {
        await appointmentService.update(id, formData)
      } else {
        await appointmentService.create(formData)
      }
      navigate('/appointments')
    } catch (err) {
      setApiError(err.response?.data?.message || 'Something went wrong while saving.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <p className="page-subtitle">Loading form…</p>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">{isEditing ? 'Edit Appointment' : 'New Appointment'}</h1></div>
        <Button variant="secondary" onClick={() => navigate('/appointments')}>← Back</Button>
      </div>

      <div className="section-card">
        {apiError && <p className="form-error">{apiError}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Patient *</label>
              <select
                name="patientId"
                className={`form-input${errors.patientId ? ' form-input--error' : ''}`}
                value={formData.patientId}
                onChange={handleChange}
              >
                <option value="">Select patient</option>
                {patients.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.phone})</option>)}
              </select>
              {errors.patientId && <p className="form-error-text">{errors.patientId}</p>}
              {patients.length === 0 && <p className="form-error-text">No patients yet — add one first.</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Doctor *</label>
              <select
                name="doctorId"
                className={`form-input${errors.doctorId ? ' form-input--error' : ''}`}
                value={formData.doctorId}
                onChange={handleChange}
              >
                <option value="">Select doctor</option>
                {doctors.map((d) => <option key={d.id} value={d.id}>{d.name} — {d.specialization}</option>)}
              </select>
              {errors.doctorId && <p className="form-error-text">{errors.doctorId}</p>}
              {doctors.length === 0 && <p className="form-error-text">No doctors yet — add one first.</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Date *</label>
              <input type="date" name="date" className={`form-input${errors.date ? ' form-input--error' : ''}`} value={formData.date} onChange={handleChange} />
              {errors.date && <p className="form-error-text">{errors.date}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Time *</label>
              <input type="time" name="time" className={`form-input${errors.time ? ' form-input--error' : ''}`} value={formData.time} onChange={handleChange} />
              {errors.time && <p className="form-error-text">{errors.time}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Status</label>
              <select name="status" className="form-input" value={formData.status} onChange={handleChange}>
                {['pending', 'confirmed', 'cancelled', 'completed'].map((s) => (
                  <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                ))}
              </select>
            </div>

            <div className="form-group form-group--full">
              <label className="form-label">Reason / Notes</label>
              <textarea name="reason" className="form-input form-textarea" rows={3} value={formData.reason} onChange={handleChange} />
            </div>
          </div>

          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate('/appointments')}>Cancel</Button>
            <Button type="submit" variant="primary" disabled={saving}>
              {saving ? 'Saving…' : isEditing ? 'Update' : 'Book Appointment'}
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}

export default AppointmentForm
