import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import ipdService from '../../services/ipdService'

const daysBetween = (start, end) => {
  if (!start) return 0
  const ms = new Date(end || new Date()) - new Date(start)
  return Math.max(1, Math.ceil(ms / (1000 * 60 * 60 * 24)))
}

function IPDDischargeForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [admission, setAdmission] = useState(null)
  const [dischargeDate, setDischargeDate]   = useState(new Date().toISOString().slice(0, 10))
  const [dischargeNotes, setDischargeNotes] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving]   = useState(false)
  const [apiError, setApiError] = useState('')

  useEffect(() => {
    ipdService.getById(id)
      .then((res) => setAdmission(res.data.data))
      .catch(() => setApiError('Could not load this admission.'))
      .finally(() => setLoading(false))
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setApiError('')
    try {
      await ipdService.update(id, { dischargeDate, dischargeNotes })
      navigate('/ipd')
    } catch (err) {
      setApiError(err.response?.data?.message || 'Something went wrong while saving.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <DashboardLayout><p className="page-subtitle">Loading admission…</p></DashboardLayout>
  if (apiError && !admission) {
    return (
      <DashboardLayout>
        <p className="form-error">{apiError}</p>
        <Button variant="secondary" onClick={() => navigate('/ipd')}>← Back</Button>
      </DashboardLayout>
    )
  }

  const totalDays    = daysBetween(admission.admissionDate, dischargeDate)
  const dailyCharge   = admission.ward?.chargePerDay || 0
  const totalCharges  = totalDays * dailyCharge

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Discharge Patient</h1><p className="page-subtitle">IPD ID: {admission.id}</p></div>
        <Button variant="secondary" onClick={() => navigate('/ipd')}>← Back</Button>
      </div>
      <div className="section-card" style={{ padding: 24 }}>
        {apiError && <p className="form-error">{apiError}</p>}

        <div className="profile-details-grid" style={{ marginBottom: 24 }}>
          {[
            ['Patient', admission.patient?.name],
            ['Doctor', admission.doctor?.name],
            ['Ward / Bed', admission.ward ? `${admission.ward.name} — ${admission.bedNo}` : '—'],
            ['Admission Date', admission.admissionDate ? new Date(admission.admissionDate).toLocaleDateString() : '—'],
            ['Diagnosis', admission.diagnosis || '—'],
            ['Days Admitted (so far)', totalDays],
          ].map(([label, value]) => (
            <div className="detail-item" key={label}><span className="detail-label">{label}</span><span className="detail-value">{value}</span></div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Discharge Date *</label>
              <input type="date" className="form-input" value={dischargeDate} onChange={(e) => setDischargeDate(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Total Bed Charges</label>
              <input className="form-input" readOnly value={dailyCharge ? `Rs. ${totalCharges}` : 'No bed assigned'} />
            </div>
            <div className="form-group form-group--full">
              <label className="form-label">Discharge Notes / Instructions</label>
              <textarea className="form-input form-textarea" rows={4} value={dischargeNotes} onChange={(e) => setDischargeNotes(e.target.value)} />
            </div>
          </div>
          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate('/ipd')}>Cancel</Button>
            <Button type="submit" variant="danger" disabled={saving}>{saving ? 'Discharging…' : 'Confirm Discharge'}</Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
export default IPDDischargeForm
