import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'
import patientService from '../../services/patientService'

const columns = [
  { key: 'id',               label: 'Patient ID', width: 90  },
  { key: 'name',             label: 'Name'                    },
  { key: 'age',              label: 'Age',        width: 60   },
  { key: 'gender',           label: 'Gender',     width: 90   },
  { key: 'phone',            label: 'Phone'                   },
  { key: 'bloodGroup',       label: 'Blood Group', width: 110 },
  {
    key: 'registrationDate',
    label: 'Registered',
    render: (v) => v ? new Date(v).toLocaleDateString() : '—',
  },
  {
    key: 'actions',
    label: 'Actions',
    width: 160,
    render: (_, row) => (
      <div className="table-actions">
        <a href={`/patients/${row.id}`}      className="action-link action-link--view">View</a>
        <a href={`/patients/${row.id}/edit`} className="action-link action-link--edit">Edit</a>
      </div>
    ),
  },
]

function PatientList() {
  const navigate = useNavigate()
  const [search, setSearch]     = useState('')
  const [patients, setPatients] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState('')

  const fetchPatients = () => {
    setLoading(true)
    patientService.getAll()
      .then((res) => setPatients(res.data.data))
      .catch(() => setError('Could not load patients. Is the backend running?'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchPatients() }, [])

  const filtered = patients.filter((p) =>
    p.name?.toLowerCase().includes(search.toLowerCase()) ||
    String(p.id).includes(search) ||
    p.phone?.includes(search)
  )

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <h1 className="page-title">Patients</h1>
          <p className="page-subtitle">Manage patient records</p>
        </div>
        <Button variant="primary" onClick={() => navigate('/patients/new')}>
          + Add Patient
        </Button>
      </div>

      <div className="section-card">
        <div className="section-card-header">
          <input
            type="text"
            className="form-input search-input"
            placeholder="Search by name, ID, or phone…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="record-count">{loading ? 'Loading…' : `${filtered.length} records`}</span>
        </div>

        {error && <p className="form-error">{error}</p>}

        <Table
          columns={columns}
          data={filtered}
          onRowClick={(row) => navigate(`/patients/${row.id}`)}
        />
      </div>
    </DashboardLayout>
  )
}

export default PatientList
