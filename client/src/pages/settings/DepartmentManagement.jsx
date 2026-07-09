import React, { useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'

const INIT = [
  { id: 'DEP001', name: 'Cardiology',   description: 'Heart and cardiovascular diseases' },
  { id: 'DEP002', name: 'Neurology',    description: 'Brain, spine and nervous system'   },
  { id: 'DEP003', name: 'Orthopedics', description: 'Bones, joints and muscles'          },
  { id: 'DEP004', name: 'Pediatrics',  description: 'Children health and development'    },
  { id: 'DEP005', name: 'General OPD', description: 'General outpatient consultations'   },
]

const columns = [
  { key: 'id',          label: 'ID'          },
  { key: 'name',        label: 'Department'  },
  { key: 'description', label: 'Description' },
  { key: 'actions', label: 'Actions', render: (_, row) => (
    <div className="table-actions">
      <button className="action-link action-link--edit" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>Edit</button>
      <button className="action-link action-link--view" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: '#dc2626' }}>Delete</button>
    </div>
  )},
]

function DepartmentManagement() {
  const [depts] = useState(INIT)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm]         = useState({ name: '', description: '' })

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Department Management</h1><p className="page-subtitle">Manage hospital departments</p></div>
        <Button variant="primary" onClick={() => setShowForm(!showForm)}>+ Add Department</Button>
      </div>
      {showForm && (
        <div className="section-card" style={{ padding: 24, marginBottom: 24 }}>
          <h3 style={{ marginBottom: 16, fontWeight: 600 }}>New Department</h3>
          <div className="form-grid">
            <div className="form-group"><label className="form-label">Department Name *</label><input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
            <div className="form-group"><label className="form-label">Description</label><input className="form-input" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></div>
          </div>
          <div className="form-actions">
            <Button variant="secondary" onClick={() => setShowForm(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setShowForm(false)}>Save Department</Button>
          </div>
        </div>
      )}
      <div className="section-card">
        <Table columns={columns} data={depts} />
      </div>
    </DashboardLayout>
  )
}
export default DepartmentManagement
