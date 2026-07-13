import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'
import ipdService from '../../services/ipdService'

const columns = [
  { key: 'id',            label: 'IPD ID', width: 70 },
  { key: 'patient',       label: 'Patient',  render: (_, row) => row.patient?.name || '—' },
  { key: 'doctor',        label: 'Doctor',   render: (_, row) => row.doctor?.name  || '—' },
  { key: 'ward',          label: 'Ward',     render: (_, row) => row.ward?.name    || '—' },
  { key: 'bedNo',         label: 'Bed'       },
  { key: 'admissionDate', label: 'Admitted', render: (v) => v ? new Date(v).toLocaleDateString() : '—' },
  { key: 'diagnosis',     label: 'Diagnosis' },
  {
    key: 'status', label: 'Status',
    render: (_, row) => {
      const status = row.dischargeDate ? 'Discharged' : 'Admitted'
      return <span className={`badge badge--${status.toLowerCase()}`}>{status}</span>
    },
  },
  {
    key: 'actions', label: 'Actions', render: (_, row) => (
      !row.dischargeDate && (
        <span onClick={(e) => e.stopPropagation()}>
          <Link to={`/ipd/${row.id}/discharge`} className="action-link action-link--edit">Discharge</Link>
        </span>
      )
    ),
  },
]

function IPDList() {
  const navigate = useNavigate()
  const [search, setSearch]       = useState('')
  const [admissions, setAdmissions] = useState([])
  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState('')

  useEffect(() => {
    ipdService.getAll()
      .then((res) => setAdmissions(res.data.data))
      .catch(() => setError('Could not load IPD admissions. Is the backend running?'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = admissions.filter((i) => i.patient?.name?.toLowerCase().includes(search.toLowerCase()))

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <h1 className="page-title">IPD — Inpatient Department</h1>
          <p className="page-subtitle">Admitted patients</p>
        </div>
        <div className="page-header-actions">
          <Button variant="secondary" onClick={() => navigate('/ipd/beds')}>Bed Management</Button>
          <Button variant="primary" onClick={() => navigate('/ipd/admit')}>+ Admit Patient</Button>
        </div>
      </div>
      <div className="section-card">
        <div className="section-card-header">
          <input className="form-input search-input" placeholder="Search patient…" value={search} onChange={(e) => setSearch(e.target.value)} />
          <span className="record-count">{loading ? 'Loading…' : `${filtered.length} records`}</span>
        </div>
        {error && <p className="form-error">{error}</p>}
        <Table columns={columns} data={filtered} />
      </div>
    </DashboardLayout>
  )
}
export default IPDList
