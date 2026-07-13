import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import labService from '../../services/labService'

function LabResultEntryForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [test, setTest]       = useState(null)
  const [result, setResult]   = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving]   = useState(false)
  const [apiError, setApiError] = useState('')

  useEffect(() => {
    labService.getById(id)
      .then((res) => { setTest(res.data.data); setResult(res.data.data.result || '') })
      .catch(() => setApiError('Could not load this lab test.'))
      .finally(() => setLoading(false))
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setApiError('')
    try {
      await labService.update(id, { ...test, result, status: 'Completed' })
      navigate('/lab')
    } catch (err) {
      setApiError(err.response?.data?.message || 'Something went wrong while saving.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <DashboardLayout><p className="page-subtitle">Loading test…</p></DashboardLayout>
  if (apiError && !test) {
    return (
      <DashboardLayout>
        <p className="form-error">{apiError}</p>
        <Button variant="secondary" onClick={() => navigate('/lab')}>← Back</Button>
      </DashboardLayout>
    )
  }

  const isCompleted = test.status === 'Completed'

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">{isCompleted ? 'View Result' : 'Enter Lab Result'}</h1><p className="page-subtitle">Lab ID: {id}</p></div>
        <Button variant="secondary" onClick={() => navigate('/lab')}>← Back</Button>
      </div>
      <div className="section-card" style={{ padding: 24 }}>
        {apiError && <p className="form-error">{apiError}</p>}

        <div className="profile-details-grid" style={{ marginBottom: 24 }}>
          {[
            ['Patient', test.patient?.name],
            ['Doctor', test.doctor?.name || '—'],
            ['Test', test.testName],
            ['Sample', test.sampleType || '—'],
            ['Date', test.date ? new Date(test.date).toLocaleDateString() : '—'],
            ['Status', test.status],
          ].map(([label, value]) => (
            <div className="detail-item" key={label}><span className="detail-label">{label}</span><span className="detail-value">{value}</span></div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group form-group--full" style={{ marginBottom: 16 }}>
            <label className="form-label">Result *</label>
            <textarea
              className="form-input form-textarea"
              rows={6}
              value={result}
              onChange={(e) => setResult(e.target.value)}
              placeholder="Enter test result values and interpretation…"
              readOnly={isCompleted}
            />
          </div>
          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate('/lab')}>{isCompleted ? 'Close' : 'Cancel'}</Button>
            {!isCompleted && (
              <Button type="submit" variant="primary" disabled={saving}>{saving ? 'Saving…' : 'Save Result'}</Button>
            )}
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
export default LabResultEntryForm
