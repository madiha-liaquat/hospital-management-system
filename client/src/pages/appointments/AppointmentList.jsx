import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'
import appointmentService from '../../services/appointmentService'

const columns = [
  { key: 'id',      label: 'ID', width: 60 },
  { key: 'patient', label: 'Patient', render: (_, row) => row.patient?.name || '—' },
  { key: 'doctor',  label: 'Doctor',  render: (_, row) => row.doctor?.name  || '—' },
  { key: 'date',    label: 'Date', render: (v) => v ? new Date(v).toLocaleDateString() : '—' },
  { key: 'time',    label: 'Time' },
  { key: 'reason',  label: 'Reason' },
  { key: 'status',  label: 'Status', render: (v) => <span className={`badge badge--${v?.toLowerCase()}`}>{v}</span> },
  {
    key: 'actions', label: 'Actions', width: 80, render: (_, row) => (
      <span onClick={(e) => e.stopPropagation()}>
        <Link to={`/appointments/${row.id}/edit`} className="action-link action-link--edit">Edit</Link>
      </span>
    ),
  },
]

function AppointmentList() {
  const navigate = useNavigate()
  const [search, setSearch]           = useState('')
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading]         = useState(true)
  const [error, setError]             = useState('')

  useEffect(() => {
    appointmentService.getAll()
      .then((res) => setAppointments(res.data.data))
      .catch(() => setError('Could not load appointments. Is the backend running?'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = appointments.filter((a) =>
    a.patient?.name?.toLowerCase().includes(search.toLowerCase()) ||
    a.doctor?.name?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <h1 className="page-title">Appointments</h1>
          <p className="page-subtitle">Manage all appointments</p>
        </div>
        <div className="page-header-actions">
          <Button variant="secondary" onClick={() => navigate('/appointments/calendar')}>Calendar View</Button>
          <Button variant="primary" onClick={() => navigate('/appointments/new')}>+ New Appointment</Button>
        </div>
      </div>

      <div className="section-card">
        <div className="section-card-header">
          <input className="form-input search-input" placeholder="Search patient or doctor…" value={search} onChange={(e) => setSearch(e.target.value)} />
          <span className="record-count">{loading ? 'Loading…' : `${filtered.length} records`}</span>
        </div>

        {error && <p className="form-error">{error}</p>}

        <Table columns={columns} data={filtered} onRowClick={(row) => navigate(`/appointments/${row.id}/edit`)} />
      </div>
    </DashboardLayout>
  )
}

export default AppointmentList
