import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import ipdService from '../../services/ipdService'

function BedManagement() {
  const navigate = useNavigate()
  const [wards, setWards]     = useState([])
  const [admissions, setAdmissions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  useEffect(() => {
    Promise.all([ipdService.getWards(), ipdService.getAll()])
      .then(([wRes, aRes]) => {
        setWards(wRes.data.data)
        setAdmissions(aRes.data.data.filter((a) => !a.dischargeDate))
      })
      .catch(() => setError('Could not load bed data. Is the backend running?'))
      .finally(() => setLoading(false))
  }, [])

  const patientForBed = (wardId) =>
    admissions.find((a) => a.wardId === wardId)?.patient?.name

  const groups = wards.reduce((acc, w) => {
    acc[w.name] = acc[w.name] || []
    acc[w.name].push(w)
    return acc
  }, {})

  const totalBeds    = wards.length
  const occupiedBeds = wards.filter((w) => w.status === 'occupied').length

  if (loading) return <DashboardLayout><p className="page-subtitle">Loading bed data…</p></DashboardLayout>

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Bed Management</h1><p className="page-subtitle">Ward &amp; bed availability</p></div>
        <Button variant="primary" onClick={() => navigate('/ipd/admit')}>+ Admit Patient</Button>
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="stats-grid" style={{ marginBottom: 24 }}>
        {[
          { label: 'Total Beds',     value: totalBeds },
          { label: 'Occupied',       value: occupiedBeds },
          { label: 'Available',      value: totalBeds - occupiedBeds },
          { label: 'Occupancy Rate', value: totalBeds ? `${Math.round((occupiedBeds / totalBeds) * 100)}%` : '0%' },
        ].map((s) => (
          <div key={s.label} className="stat-card">
            <div className="stat-card-body"><p className="stat-card-title">{s.label}</p><p className="stat-card-value">{s.value}</p></div>
          </div>
        ))}
      </div>

      {Object.entries(groups).map(([wardName, beds]) => (
        <div key={wardName} className="section-card" style={{ marginBottom: 20 }}>
          <div className="section-card-header"><h2 className="section-card-title">{wardName}</h2></div>
          <div style={{ padding: 20, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12 }}>
            {beds.map((bed) => (
              <div key={bed.id} style={{
                padding: '14px 16px', borderRadius: 8, textAlign: 'center',
                background: bed.status === 'occupied' ? '#fee2e2' : '#dcfce7',
                border: `1px solid ${bed.status === 'occupied' ? '#fca5a5' : '#86efac'}`,
              }}>
                <p style={{ fontWeight: 700, fontSize: 15 }}>{bed.bedNo}</p>
                <p style={{ fontSize: 12, color: bed.status === 'occupied' ? '#991b1b' : '#166534', marginTop: 4 }}>
                  {bed.status === 'occupied' ? (patientForBed(bed.id) || 'Occupied') : 'Available'}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </DashboardLayout>
  )
}
export default BedManagement
