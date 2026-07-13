import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import labService from '../../services/labService'
import patientService from '../../services/patientService'
import doctorService from '../../services/doctorService'

const TESTS   = ['CBC', 'Blood Glucose (Fasting)', 'Blood Glucose (PP)', 'HbA1c', 'Lipid Profile', 'Liver Function Test', 'Kidney Function Test', 'Urine R/E', 'Thyroid Profile', 'ECG']
const SAMPLES = ['Blood', 'Urine', 'Stool', 'Swab', 'Sputum']

function LabTestOrderForm() {
  const navigate = useNavigate()
  const [form, setForm]         = useState({ patientId: '', doctorId: '', testName: '', sampleType: '', date: '' })
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors]   = useState([])
  const [errors, setErrors]     = useState({})
  const [loading, setLoading]   = useState(true)
  const [saving, setSaving]     = useState(false)
  const [apiError, setApiError] = useState('')

  useEffect(() => {
    Promise.all([patientService.getAll(), doctorService.getAll()])
      .then(([pRes, dRes]) => { setPatients(pRes.data.data); setDoctors(dRes.data.data) })
      .catch(() => setApiError('Could not load form data.'))
      .finally(() => setLoading(false))
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const validate = () => {
    const newErrors = {}
    if (!form.patientId) newErrors.patientId = 'Patient is required'
    if (!form.testName)  newErrors.testName  = 'Test is required'
    if (!form.date)       newErrors.date      = 'Date is required'
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }

    setSaving(true)
    setApiError('')
    try {
      await labService.create(form)
      navigate('/lab')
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
        <div><h1 className="page-title">Order Lab Test</h1></div>
        <Button variant="secondary" onClick={() => navigate('/lab')}>← Back</Button>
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
              <label className="form-label">Referring Doctor</label>
              <select name="doctorId" className="form-input" value={form.doctorId} onChange={handleChange}>
                <option value="">Select doctor</option>
                {doctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Test *</label>
              <select name="testName" className={`form-input${errors.testName ? ' form-input--error' : ''}`} value={form.testName} onChange={handleChange}>
                <option value="">Select test</option>
                {TESTS.map((t) => <option key={t}>{t}</option>)}
              </select>
              {errors.testName && <p className="form-error-text">{errors.testName}</p>}
            </div>
            <div className="form-group">
              <label className="form-label">Sample Type</label>
              <select name="sampleType" className="form-input" value={form.sampleType} onChange={handleChange}>
                <option value="">Select sample</option>
                {SAMPLES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Date *</label>
              <input type="date" name="date" className={`form-input${errors.date ? ' form-input--error' : ''}`} value={form.date} onChange={handleChange} />
              {errors.date && <p className="form-error-text">{errors.date}</p>}
            </div>
          </div>
          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate('/lab')}>Cancel</Button>
            <Button type="submit" variant="primary" disabled={saving}>{saving ? 'Ordering…' : 'Order Test'}</Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
export default LabTestOrderForm
