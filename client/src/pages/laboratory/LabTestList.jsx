import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'
import labService from '../../services/labService'

const columns = [
  { key: 'id',         label: 'Lab ID', width: 70 },
  { key: 'patient',    label: 'Patient', render: (_, row) => row.patient?.name || '—' },
  { key: 'doctor',     label: 'Doctor',  render: (_, row) => row.doctor?.name  || '—' },
  { key: 'testName',   label: 'Test'    },
  { key: 'sampleType', label: 'Sample'  },
  { key: 'date',       label: 'Date', render: (v) => v ? new Date(v).toLocaleDateString() : '—' },
  { key: 'status', label: 'Status', render: (v) => <span className={`badge badge--${v?.toLowerCase()}`}>{v}</span> },
  {
    key: 'actions', label: 'Actions', render: (_, row) => (
      <span onClick={(e) => e.stopPropagation()}>
        <Link to={`/lab/${row.id}/result`} className={`action-link action-link--${row.status === 'Pending' ? 'edit' : 'view'}`}>
          {row.status === 'Pending' ? 'Enter Result' : 'View Result'}
        </Link>
      </span>
    ),
  },
]

function LabTestList() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [tests, setTests]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  useEffect(() => {
    labService.getAll()
      .then((res) => setTests(res.data.data))
      .catch(() => setError('Could not load lab tests. Is the backend running?'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = tests.filter((l) =>
    l.patient?.name?.toLowerCase().includes(search.toLowerCase()) ||
    l.testName?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Laboratory Tests</h1><p className="page-subtitle">Test orders and results</p></div>
        <Button variant="primary" onClick={() => navigate('/lab/order')}>+ Order Test</Button>
      </div>
      <div className="section-card">
        <div className="section-card-header">
          <input className="form-input search-input" placeholder="Search patient or test…" value={search} onChange={(e) => setSearch(e.target.value)} />
          <span className="record-count">{loading ? 'Loading…' : `${filtered.length} records`}</span>
        </div>
        {error && <p className="form-error">{error}</p>}
        <Table columns={columns} data={filtered} />
      </div>
    </DashboardLayout>
  )
}
export default LabTestList
