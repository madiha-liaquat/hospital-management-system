import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'

const DUMMY = [
  { id: 'OPD001', patient: 'Rohan Mehta',  doctor: 'Dr. Sharma', date: '2024-07-01', diagnosis: 'Hypertension follow-up', followUpDate: '2024-08-01' },
  { id: 'OPD002', patient: 'Priya Singh',  doctor: 'Dr. Kapoor', date: '2024-07-01', diagnosis: 'Migraine',               followUpDate: '2024-07-15' },
  { id: 'OPD003', patient: 'Amit Verma',   doctor: 'Dr. Sharma', date: '2024-06-28', diagnosis: 'Fever and cough',        followUpDate: '-'          },
]

const columns = [
  { key: 'id',           label: 'OPD ID'   },
  { key: 'patient',      label: 'Patient'  },
  { key: 'doctor',       label: 'Doctor'   },
  { key: 'date',         label: 'Date'     },
  { key: 'diagnosis',    label: 'Diagnosis'},
  { key: 'followUpDate', label: 'Follow-up'},
  { key: 'actions', label: 'Actions', render: (_, row) => (
    <div className="table-actions">
      <a href={`/opd/${row.id}/edit`}         className="action-link action-link--edit">Edit</a>
      <a href={`/opd/${row.id}/prescription`} className="action-link action-link--view">Rx</a>
    </div>
  )},
]

function OPDList() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const filtered = DUMMY.filter(o => o.patient.toLowerCase().includes(search.toLowerCase()))
  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">OPD</h1><p className="page-subtitle">Outpatient consultation records</p></div>
        <Button variant="primary" onClick={() => navigate('/opd/new')}>+ New Consultation</Button>
      </div>
      <div className="section-card">
        <div className="section-card-header">
          <input className="form-input search-input" placeholder="Search patient..." value={search} onChange={e => setSearch(e.target.value)} />
          <span className="record-count">{filtered.length} records</span>
        </div>
        <Table columns={columns} data={filtered} />
      </div>
    </DashboardLayout>
  )
}
export default OPDList
