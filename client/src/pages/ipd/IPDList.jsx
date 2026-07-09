import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'

const DUMMY = [
  { id: 'IPD001', patient: 'Sunita Patel', doctor: 'Dr. Sharma', ward: 'General', bed: 'B-04', admissionDate: '2024-06-20', diagnosis: 'Diabetic management',   status: 'Admitted'  },
  { id: 'IPD002', patient: 'Rakesh Kumar', doctor: 'Dr. Gupta',  ward: 'ICU',     bed: 'I-01', admissionDate: '2024-06-25', diagnosis: 'Post-surgery recovery', status: 'Admitted'  },
  { id: 'IPD003', patient: 'Meena Joshi',  doctor: 'Dr. Kapoor', ward: 'General', bed: 'B-09', admissionDate: '2024-06-18', diagnosis: 'Pneumonia',             status: 'Discharged' },
]

const columns = [
  { key: 'id',            label: 'IPD ID'     },
  { key: 'patient',       label: 'Patient'    },
  { key: 'doctor',        label: 'Doctor'     },
  { key: 'ward',          label: 'Ward'       },
  { key: 'bed',           label: 'Bed'        },
  { key: 'admissionDate', label: 'Admitted'   },
  { key: 'diagnosis',     label: 'Diagnosis'  },
  { key: 'status',        label: 'Status', render: v => <span className={`badge badge--${v.toLowerCase()}`}>{v}</span> },
  { key: 'actions', label: 'Actions', render: (_, row) => (
    <a href={`/ipd/${row.id}/discharge`} className="action-link action-link--edit">Discharge</a>
  )},
]

function IPDList() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const filtered = DUMMY.filter(i => i.patient.toLowerCase().includes(search.toLowerCase()))
  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <h1 className="page-title">IPD — Inpatient Department</h1>
          <p className="page-subtitle">Currently admitted patients</p>
        </div>
        <div className="page-header-actions">
          <Button variant="secondary" onClick={() => navigate('/ipd/beds')}>🛏️ Bed Management</Button>
          <Button variant="primary" onClick={() => navigate('/ipd/admit')}>+ Admit Patient</Button>
        </div>
      </div>
      <div className="section-card">
        <div className="section-card-header">
          <input className="form-input search-input" placeholder="Search patient…" value={search} onChange={e => setSearch(e.target.value)} />
          <span className="record-count">{filtered.length} records</span>
        </div>
        <Table columns={columns} data={filtered} />
      </div>
    </DashboardLayout>
  )
}
export default IPDList
