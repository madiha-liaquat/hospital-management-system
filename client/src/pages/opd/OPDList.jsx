import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'
import opdService from '../../services/opdService'

const columns = [
  { key: 'id',           label: 'OPD ID', width: 70 },
  { key: 'patient',      label: 'Patient',  render: (_, row) => row.patient?.name || '—' },
  { key: 'doctor',       label: 'Doctor',   render: (_, row) => row.doctor?.name  || '—' },
  { key: 'date',         label: 'Date', render: (v) => v ? new Date(v).toLocaleDateString() : '—' },
  { key: 'diagnosis',    label: 'Diagnosis' },
  { key: 'followUpDate', label: 'Follow-up', render: (v) => v ? new Date(v).toLocaleDateString() : '—' },
  {
    key: 'actions', label: 'Actions', render: (_, row) => (
      <div className="table-actions" onClick={(e) => e.stopPropagation()}>
        <Link to={`/opd/${row.id}/edit`}         className="action-link action-link--edit">Edit</Link>
        <Link to={`/opd/${row.id}/prescription`} className="action-link action-link--view">Rx</Link>
      </div>
    ),
  },
]

function OPDList() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [visits, setVisits] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  useEffect(() => {
    opdService.getAll()
      .then((res) => setVisits(res.data.data))
      .catch(() => setError('Could not load OPD visits. Is the backend running?'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = visits.filter((o) => o.patient?.name?.toLowerCase().includes(search.toLowerCase()))

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">OPD</h1><p className="page-subtitle">Outpatient consultation records</p></div>
        <Button variant="primary" onClick={() => navigate('/opd/new')}>+ New Consultation</Button>
      </div>
      <div className="section-card">
        <div className="section-card-header">
          <input className="form-input search-input" placeholder="Search patient…" value={search} onChange={(e) => setSearch(e.target.value)} />
          <span className="record-count">{loading ? 'Loading…' : `${filtered.length} records`}</span>
        </div>
        {error && <p className="form-error">{error}</p>}
        <Table columns={columns} data={filtered} onRowClick={(row) => navigate(`/opd/${row.id}/prescription`)} />
      </div>
    </DashboardLayout>
  )
}
export default OPDList
