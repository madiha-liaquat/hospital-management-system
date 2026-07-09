import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import Table from '../../components/common/Table'
import patientService from '../../services/patientService'

const visitColumns = [
  { key: 'date',      label: 'Date'      },
  { key: 'type',      label: 'Type',     render: (v) => <span className={`badge badge--${v.toLowerCase()}`}>{v}</span> },
  { key: 'doctor',    label: 'Doctor'    },
  { key: 'diagnosis', label: 'Diagnosis' },
  { key: 'status',    label: 'Status',   render: (v) => <span className={`badge badge--${v.toLowerCase()}`}>{v}</span> },
]

function PatientDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [patient, setPatient] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  useEffect(() => {
    patientService.getById(id)
      .then((res) => setPatient(res.data.data))
      .catch(() => setError('Could not load this patient. They may not exist.'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <DashboardLayout>
        <p className="page-subtitle">Loading patient profile…</p>
      </DashboardLayout>
    )
  }

  if (error || !patient) {
    return (
      <DashboardLayout>
        <p className="form-error">{error || 'Patient not found.'}</p>
        <Button variant="secondary" onClick={() => navigate('/patients')}>← Back to Patients</Button>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <h1 className="page-title">Patient Profile</h1>
          <p className="page-subtitle">ID: {patient.id}</p>
        </div>
        <div className="page-header-actions">
          <Button variant="secondary" onClick={() => navigate('/patients')}>← Back</Button>
          <Button variant="primary" onClick={() => navigate(`/patients/${patient.id}/edit`)}>Edit</Button>
        </div>
      </div>

      {/* Profile Card */}
      <div className="section-card">
        <div className="profile-header">
          <div className="profile-avatar">{patient.name?.charAt(0)}</div>
          <div className="profile-info">
            <h2 className="profile-name">{patient.name}</h2>
            <p className="profile-meta">
              {patient.age} yrs • {patient.gender} • Blood Group: <strong>{patient.bloodGroup || '—'}</strong>
            </p>
            <p className="profile-meta">
              Registered: {patient.registrationDate ? new Date(patient.registrationDate).toLocaleDateString() : '—'}
            </p>
          </div>
        </div>

        <div className="profile-details-grid">
          <div className="detail-item">
            <span className="detail-label">Phone</span>
            <span className="detail-value">{patient.phone || '—'}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Emergency Contact</span>
            <span className="detail-value">{patient.emergencyContact || '—'}</span>
          </div>
          <div className="detail-item detail-item--full">
            <span className="detail-label">Address</span>
            <span className="detail-value">{patient.address || '—'}</span>
          </div>
          <div className="detail-item detail-item--full">
            <span className="detail-label">Medical History</span>
            <span className="detail-value">{patient.medicalHistory || '—'}</span>
          </div>
        </div>
      </div>

      {/* Visit History — will populate once Appointments/OPD modules are connected */}
      <div className="section-card">
        <div className="section-card-header">
          <h2 className="section-card-title">Visit History</h2>
        </div>
        <Table columns={visitColumns} data={[]} />
      </div>
    </DashboardLayout>
  )
}

export default PatientDetails
