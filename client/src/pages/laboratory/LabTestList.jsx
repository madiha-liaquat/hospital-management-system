import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'

const DUMMY = [
  { id: 'LAB001', patient: 'Rohan Mehta',  doctor: 'Dr. Sharma', testName: 'CBC',           sampleType: 'Blood', status: 'Completed', date: '2024-07-01' },
  { id: 'LAB002', patient: 'Priya Singh',  doctor: 'Dr. Kapoor', testName: 'Blood Glucose', sampleType: 'Blood', status: 'Pending',   date: '2024-07-01' },
  { id: 'LAB003', patient: 'Amit Verma',   doctor: 'Dr. Gupta',  testName: 'Urine R/E',     sampleType: 'Urine', status: 'Pending',   date: '2024-07-02' },
  { id: 'LAB004', patient: 'Sunita Patel', doctor: 'Dr. Sharma', testName: 'HbA1c',         sampleType: 'Blood', status: 'Completed', date: '2024-06-28' },
]

const columns = [
  { key: 'id',         label: 'Lab ID'  },
  { key: 'patient',    label: 'Patient' },
  { key: 'doctor',     label: 'Doctor'  },
  { key: 'testName',   label: 'Test'    },
  { key: 'sampleType', label: 'Sample'  },
  { key: 'date',       label: 'Date'    },
  { key: 'status', label: 'Status', render: v => <span className={`badge badge--${v.toLowerCase()}`}>{v}</span> },
  { key: 'actions', label: 'Actions', render: (_, row) => (
    <a href={`/lab/${row.id}/result`} className={`action-link action-link--${row.status === 'Pending' ? 'edit' : 'view'}`}>
      {row.status === 'Pending' ? 'Enter Result' : 'View Result'}
    </a>
  )},
]

function LabTestList() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const filtered = DUMMY.filter(l => l.patient.toLowerCase().includes(search.toLowerCase()) || l.testName.toLowerCase().includes(search.toLowerCase()))
  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Laboratory Tests</h1><p className="page-subtitle">Test orders and results</p></div>
        <Button variant="primary" onClick={() => navigate('/lab/order')}>+ Order Test</Button>
      </div>
      <div className="section-card">
        <div className="section-card-header">
          <input className="form-input search-input" placeholder="Search patient or test…" value={search} onChange={e => setSearch(e.target.value)} />
          <span className="record-count">{filtered.length} records</span>
        </div>
        <Table columns={columns} data={filtered} />
      </div>
    </DashboardLayout>
  )
}
export default LabTestList
