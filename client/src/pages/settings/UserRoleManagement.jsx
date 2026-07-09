import React from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Table from '../../components/common/Table'

const ROLES = [
  { role: 'Admin',        permissions: 'Full access to all modules', users: 1 },
  { role: 'Doctor',       permissions: 'OPD, IPD, Appointments, Lab orders', users: 4 },
  { role: 'Receptionist', permissions: 'Patients, Appointments, Billing', users: 2 },
  { role: 'Nurse',        permissions: 'IPD, OPD vitals, Lab results', users: 6 },
  { role: 'Pharmacist',   permissions: 'Pharmacy module only', users: 2 },
  { role: 'Accountant',   permissions: 'Billing and Reports', users: 1 },
]

const USERS = [
  { id: 'U001', name: 'Dr. Admin',       email: 'admin@hospital.com',        role: 'Admin',        status: 'Active'   },
  { id: 'U002', name: 'Dr. R. Sharma',   email: 'sharma@hospital.com',       role: 'Doctor',       status: 'Active'   },
  { id: 'U003', name: 'Dr. N. Kapoor',   email: 'kapoor@hospital.com',       role: 'Doctor',       status: 'Active'   },
  { id: 'U004', name: 'Priya Reception', email: 'reception@hospital.com',    role: 'Receptionist', status: 'Active'   },
  { id: 'U005', name: 'Anil Pharmacist', email: 'pharmacy@hospital.com',     role: 'Pharmacist',   status: 'Inactive' },
]

const roleColumns = [
  { key: 'role',        label: 'Role'        },
  { key: 'permissions', label: 'Permissions' },
  { key: 'users',       label: 'Users',      render: v => <span className="badge badge--confirmed">{v} users</span> },
]

const userColumns = [
  { key: 'id',     label: 'ID'     },
  { key: 'name',   label: 'Name'   },
  { key: 'email',  label: 'Email'  },
  { key: 'role',   label: 'Role'   },
  { key: 'status', label: 'Status', render: v => <span className={`badge badge--${v === 'Active' ? 'confirmed' : 'cancelled'}`}>{v}</span> },
]

function UserRoleManagement() {
  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">User & Role Management</h1><p className="page-subtitle">Roles, permissions, and user accounts</p></div>
      </div>
      <div className="section-card" style={{ marginBottom: 24 }}>
        <div className="section-card-header"><h2 className="section-card-title">Roles & Permissions</h2></div>
        <Table columns={roleColumns} data={ROLES} />
      </div>
      <div className="section-card">
        <div className="section-card-header"><h2 className="section-card-title">System Users</h2></div>
        <Table columns={userColumns} data={USERS} />
      </div>
    </DashboardLayout>
  )
}
export default UserRoleManagement
