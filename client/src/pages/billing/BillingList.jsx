import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'

const DUMMY = [
  { id: 'INV001', patient: 'Rohan Mehta',  date: '2024-07-01', totalAmount: '₹1,850', paidAmount: '₹1,850', paymentMethod: 'Cash',   status: 'Paid'    },
  { id: 'INV002', patient: 'Priya Singh',  date: '2024-07-01', totalAmount: '₹2,400', paidAmount: '₹0',     paymentMethod: '—',      status: 'Pending' },
  { id: 'INV003', patient: 'Sunita Patel', date: '2024-06-30', totalAmount: '₹18,500',paidAmount: '₹18,500',paymentMethod: 'Card',   status: 'Paid'    },
  { id: 'INV004', patient: 'Vikram Rao',   date: '2024-06-28', totalAmount: '₹3,200', paidAmount: '₹2,000', paymentMethod: 'UPI',    status: 'Pending' },
]

const columns = [
  { key: 'id',            label: 'Invoice ID'   },
  { key: 'patient',       label: 'Patient'      },
  { key: 'date',          label: 'Date'         },
  { key: 'totalAmount',   label: 'Total'        },
  { key: 'paidAmount',    label: 'Paid'         },
  { key: 'paymentMethod', label: 'Payment'      },
  { key: 'status', label: 'Status', render: v => <span className={`badge badge--${v.toLowerCase()}`}>{v}</span> },
  { key: 'actions', label: 'Actions', render: (_, row) => (
    <a href={`/billing/${row.id}`} className="action-link action-link--view">View</a>
  )},
]

function BillingList() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const filtered = DUMMY.filter(b => b.patient.toLowerCase().includes(search.toLowerCase()))
  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Billing</h1><p className="page-subtitle">Invoices and payments</p></div>
        <Button variant="primary" onClick={() => navigate('/billing/new')}>+ New Invoice</Button>
      </div>
      <div className="section-card">
        <div className="section-card-header">
          <input className="form-input search-input" placeholder="Search patient…" value={search} onChange={e => setSearch(e.target.value)} />
          <span className="record-count">{filtered.length} invoices</span>
        </div>
        <Table columns={columns} data={filtered} onRowClick={row => navigate(`/billing/${row.id}`)} />
      </div>
    </DashboardLayout>
  )
}
export default BillingList
