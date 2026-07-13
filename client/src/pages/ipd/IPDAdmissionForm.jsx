import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import ipdService from '../../services/ipdService'
import patientService from '../../services/patientService'
import doctorService from '../../services/doctorService'

const EMPTY = { patientId: '', doctorId: '', wardId: '', admissionDate: '', diagnosis: '', treatmentPlan: '' }

function IPDAdmissionForm() {
  const navigate = useNavigate()
  const [form, setForm]         = useState(EMPTY)
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors]   = useState([])
  const [wards, setWards]       = useState([])
  const [errors, setErrors]     = useState({})
  const [loading, setLoading]   = useState(true)
  const [saving, setSaving]     = useState(false)
  const [apiError, setApiError] = useState('')

  useEffect(() => {
    Promise.all([patientService.getAll(), doctorService.getAll(), ipdService.getWards()])
      .then(([pRes, dRes, wRes]) => {
        setPatients(pRes.data.data)
        setDoctors(dRes.data.data)
        setWards(wRes.data.data.filter((w) => w.status === 'available'))
      })
      .catch(() => setApiError('Could not load form data.'))
      .finally(() => setLoading(false))
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const validate = () => {
    const newErrors = {}
    if (!form.patientId)     newErrors.patientId = 'Patient is required'
    if (!form.doctorId)      newErrors.doctorId  = 'Doctor is required'
    if (!form.admissionDate) newErrors.admissionDate = 'Admission date is required'
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }

    setSaving(true)
    setApiError('')
    try {
      await ipdService.create(form)
      navigate('/ipd')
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
        <div><h1 className="page-title">Admit Patient</h1><p className="page-subtitle">New IPD admission</p></div>
        <Button variant="secondary" onClick={() => navigate('/ipd')}>← Back</Button>
      </div>
      <div className="section-card" style={{ padding: 24 }}>
        {apiError && <p className="form-error">{apiError}</p>}

        <form onSubmit={handleSubmit}>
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
              <label className="form-label">Admitting Doctor *</label>
              <select name="doctorId" className={`form-input${errors.doctorId ? ' form-input--error' : ''}`} value={form.doctorId} onChange={handleChange}>
                <option value="">Select doctor</option>
                {doctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
              {errors.doctorId && <p className="form-error-text">{errors.doctorId}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Ward / Bed</label>
              <select name="wardId" className="form-input" value={form.wardId} onChange={handleChange}>
                <option value="">Select an available bed</option>
                {wards.map((w) => <option key={w.id} value={w.id}>{w.name} — Bed {w.bedNo} (Rs. {w.chargePerDay}/day)</option>)}
              </select>
              {wards.length === 0 && <p className="form-error-text">No beds currently available.</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Admission Date *</label>
              <input type="date" name="admissionDate" className={`form-input${errors.admissionDate ? ' form-input--error' : ''}`} value={form.admissionDate} onChange={handleChange} />
              {errors.admissionDate && <p className="form-error-text">{errors.admissionDate}</p>}
            </div>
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
            <Button type="submit" variant="primary" disabled={saving}>{saving ? 'Admitting…' : 'Admit Patient'}</Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
export default IPDAdmissionForm
