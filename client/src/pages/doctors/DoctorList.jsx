import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import Table from '../../components/common/Table'
import doctorService from '../../services/doctorService'

const columns = [
  { key: 'id',              label: 'Doctor ID', width: 90 },
  { key: 'name',            label: 'Name'         },
  { key: 'specialization',  label: 'Specialization' },
  {
    key: 'department',
    label: 'Department',
    render: (_, row) => row.department?.name || '—',
  },
  { key: 'phone',           label: 'Phone'        },
  {
    key: 'consultationFee',
    label: 'Fee',
    render: (v) => v ? `Rs. ${v}` : '—',
  },
  {
    key: 'actions', label: 'Actions', width: 140, render: (_, row) => (
      <div className="table-actions" onClick={(e) => e.stopPropagation()}>
        <Link to={`/doctors/${row.id}`}      className="action-link action-link--view">View</Link>
        <Link to={`/doctors/${row.id}/edit`} className="action-link action-link--edit">Edit</Link>
      </div>
    ),
  },
]

function DoctorList() {
  const navigate = useNavigate()
  const [search, setSearch]   = useState('')
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  useEffect(() => {
    doctorService.getAll()
      .then((res) => setDoctors(res.data.data))
      .catch(() => setError('Could not load doctors. Is the backend running?'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = doctors.filter((d) =>
    d.name?.toLowerCase().includes(search.toLowerCase()) ||
    d.specialization?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <h1 className="page-title">Doctors</h1>
          <p className="page-subtitle">Manage doctor profiles</p>
        </div>
        <Button variant="primary" onClick={() => navigate('/doctors/new')}>+ Add Doctor</Button>
      </div>

      <div className="section-card">
        <div className="section-card-header">
          <input
            className="form-input search-input"
            placeholder="Search by name or specialization…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="record-count">{loading ? 'Loading…' : `${filtered.length} records`}</span>
        </div>

        {error && <p className="form-error">{error}</p>}

        <Table columns={columns} data={filtered} onRowClick={(row) => navigate(`/doctors/${row.id}`)} />
      </div>
    </DashboardLayout>
  )
}

export default DoctorList
