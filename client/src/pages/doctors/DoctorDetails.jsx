import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import doctorService from '../../services/doctorService'

function DoctorDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [doctor, setDoctor]   = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  useEffect(() => {
    doctorService.getById(id)
      .then((res) => setDoctor(res.data.data))
      .catch(() => setError('Could not load this doctor. They may not exist.'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <DashboardLayout>
        <p className="page-subtitle">Loading doctor profile…</p>
      </DashboardLayout>
    )
  }

  if (error || !doctor) {
    return (
      <DashboardLayout>
        <p className="form-error">{error || 'Doctor not found.'}</p>
        <Button variant="secondary" onClick={() => navigate('/doctors')}>← Back to Doctors</Button>
      </DashboardLayout>
    )
  }

  const details = [
    ['Phone', doctor.phone],
    ['Email', doctor.email],
    ['Consultation Fee', doctor.consultationFee ? `Rs. ${doctor.consultationFee}` : null],
    ['Experience', doctor.experience ? `${doctor.experience} years` : null],
  ]

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <h1 className="page-title">Doctor Profile</h1>
          <p className="page-subtitle">ID: {doctor.id}</p>
        </div>
        <div className="page-header-actions">
          <Button variant="secondary" onClick={() => navigate('/doctors')}>← Back</Button>
          <Button variant="primary" onClick={() => navigate(`/doctors/${doctor.id}/edit`)}>Edit</Button>
        </div>
      </div>

      <div className="section-card">
        <div className="profile-header">
          <div className="profile-avatar">{doctor.name?.charAt(0)}</div>
          <div className="profile-info">
            <h2 className="profile-name">{doctor.name}</h2>
            <p className="profile-meta">
              {doctor.specialization || '—'} • {doctor.department?.name || 'No department assigned'}
            </p>
            <p className="profile-meta">{doctor.qualification || '—'}</p>
          </div>
        </div>

        <div className="profile-details-grid">
          {details.map(([label, value]) => (
            <div className="detail-item" key={label}>
              <span className="detail-label">{label}</span>
              <span className="detail-value">{value || '—'}</span>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}

export default DoctorDetails
