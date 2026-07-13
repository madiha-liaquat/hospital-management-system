import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import opdService from '../../services/opdService'

function OPDPrescriptionView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [rx, setRx]           = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  useEffect(() => {
    opdService.getById(id)
      .then((res) => setRx(res.data.data))
      .catch(() => setError('Could not load this prescription.'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <DashboardLayout><p className="page-subtitle">Loading prescription…</p></DashboardLayout>
  if (error || !rx) {
    return (
      <DashboardLayout>
        <p className="form-error">{error || 'Prescription not found.'}</p>
        <Button variant="secondary" onClick={() => navigate('/opd')}>← Back</Button>
      </DashboardLayout>
    )
  }

  const vitals = rx.vitals || {}

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Prescription</h1><p className="page-subtitle">OPD ID: {rx.id}</p></div>
        <div className="page-header-actions">
          <Button variant="secondary" onClick={() => navigate('/opd')}>Back</Button>
          <Button variant="primary" onClick={() => window.print()}>Print</Button>
        </div>
      </div>
      <div className="section-card" style={{ padding: 32, maxWidth: 700, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #2563eb', paddingBottom: 16, marginBottom: 20 }}>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: '#2563eb' }}>HealthPlan Hub</h2>
            <p style={{ color: '#64748b', fontSize: 13 }}>Hospital Management System</p>
          </div>
          <div style={{ textAlign: 'right', fontSize: 13, color: '#64748b' }}>
            <p><strong>{rx.doctor?.name || '—'}</strong></p>
            <p>{rx.doctor?.specialization || '—'}</p>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20, fontSize: 14 }}>
          <div><strong>Patient:</strong> {rx.patient?.name} ({rx.patient?.age ?? '—'} yrs, {rx.patient?.gender || '—'})</div>
          <div><strong>Date:</strong> {rx.date ? new Date(rx.date).toLocaleDateString() : '—'}</div>
          <div><strong>Vitals:</strong> BP {vitals.bp || '—'} | Temp {vitals.temp || '—'} | Wt {vitals.weight || '—'}</div>
          <div><strong>Diagnosis:</strong> {rx.diagnosis || '—'}</div>
        </div>
        <h3 style={{ fontWeight: 700, marginBottom: 12 }}>Medications</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 20, fontSize: 14 }}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              {['#', 'Medicine', 'Dosage', 'Frequency', 'Duration'].map((h) => (
                <th key={h} style={{ padding: '8px 12px', textAlign: 'left', border: '1px solid #e2e8f0', fontSize: 12, color: '#64748b', textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(rx.prescriptions || []).length === 0 && (
              <tr><td colSpan={5} style={{ padding: '12px', textAlign: 'center', color: '#94a3b8', border: '1px solid #e2e8f0' }}>No medicines prescribed</td></tr>
            )}
            {(rx.prescriptions || []).map((p, i) => (
              <tr key={p.id || i}>
                <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0' }}>{i + 1}</td>
                <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0', fontWeight: 600 }}>{p.medicineName}</td>
                <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0' }}>{p.dosage}</td>
                <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0' }}>{p.frequency}</td>
                <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0' }}>{p.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rx.notes && <p style={{ fontSize: 13, color: '#475569', marginBottom: 8 }}><strong>Notes:</strong> {rx.notes}</p>}
        <p style={{ fontSize: 13, color: '#475569' }}><strong>Follow-up:</strong> {rx.followUpDate ? new Date(rx.followUpDate).toLocaleDateString() : '—'}</p>
        <div style={{ marginTop: 32, textAlign: 'right', borderTop: '1px solid #e2e8f0', paddingTop: 16 }}>
          <p style={{ fontSize: 13, color: '#64748b' }}>Doctor Signature</p>
          <p style={{ fontWeight: 700 }}>{rx.doctor?.name || '—'}</p>
        </div>
      </div>
    </DashboardLayout>
  )
}
export default OPDPrescriptionView
