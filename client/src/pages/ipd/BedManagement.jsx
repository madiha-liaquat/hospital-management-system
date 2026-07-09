import React from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'

const WARDS = [
  { name: 'General Ward', beds: [
    { no: 'B-01', status: 'occupied', patient: 'Sunita Patel' },
    { no: 'B-02', status: 'available' },
    { no: 'B-03', status: 'available' },
    { no: 'B-04', status: 'occupied', patient: 'Anil Mehta' },
    { no: 'B-05', status: 'available' },
    { no: 'B-06', status: 'occupied', patient: 'Kavita Rao' },
  ]},
  { name: 'ICU', beds: [
    { no: 'I-01', status: 'occupied', patient: 'Rakesh Kumar' },
    { no: 'I-02', status: 'available' },
    { no: 'I-03', status: 'available' },
  ]},
  { name: 'Maternity Ward', beds: [
    { no: 'M-01', status: 'available' },
    { no: 'M-02', status: 'occupied', patient: 'Pooja Sharma' },
    { no: 'M-03', status: 'available' },
    { no: 'M-04', status: 'available' },
  ]},
]

function BedManagement() {
  const navigate = useNavigate()
  const totalBeds = WARDS.reduce((sum, w) => sum + w.beds.length, 0)
  const occupiedBeds = WARDS.reduce((sum, w) => sum + w.beds.filter(b => b.status === 'occupied').length, 0)

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Bed Management</h1><p className="page-subtitle">Ward & bed availability</p></div>
        <Button variant="primary" onClick={() => navigate('/ipd/admit')}>+ Admit Patient</Button>
      </div>

      <div className="stats-grid" style={{ marginBottom: 24 }}>
        {[
          { label: 'Total Beds',     value: totalBeds,                color: '#4f46e5' },
          { label: 'Occupied',       value: occupiedBeds,             color: '#dc2626' },
          { label: 'Available',      value: totalBeds - occupiedBeds, color: '#16a34a' },
          { label: 'Occupancy Rate', value: `${Math.round((occupiedBeds/totalBeds)*100)}%`, color: '#d97706' },
        ].map(s => (
          <div key={s.label} className="stat-card" style={{ '--card-color': s.color }}>
            <div className="stat-card-body"><p className="stat-card-title">{s.label}</p><p className="stat-card-value">{s.value}</p></div>
          </div>
        ))}
      </div>

      {WARDS.map(ward => (
        <div key={ward.name} className="section-card" style={{ marginBottom: 20 }}>
          <div className="section-card-header"><h2 className="section-card-title">{ward.name}</h2></div>
          <div style={{ padding: 20, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12 }}>
            {ward.beds.map(bed => (
              <div key={bed.no} style={{
                padding: '14px 16px', borderRadius: 8, textAlign: 'center',
                background: bed.status === 'occupied' ? '#fee2e2' : '#dcfce7',
                border: `1px solid ${bed.status === 'occupied' ? '#fca5a5' : '#86efac'}`,
              }}>
                <p style={{ fontWeight: 700, fontSize: 15 }}>{bed.no}</p>
                <p style={{ fontSize: 12, color: bed.status === 'occupied' ? '#991b1b' : '#166534', marginTop: 4 }}>
                  {bed.status === 'occupied' ? bed.patient : 'Available'}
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
