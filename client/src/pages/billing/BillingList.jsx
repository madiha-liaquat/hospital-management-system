import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'
import billingService from '../../services/billingService'

const columns = [
  { key: 'id',            label: 'Invoice ID', width: 90 },
  { key: 'patient',       label: 'Patient', render: (_, row) => row.patient?.name || '—' },
  { key: 'date',          label: 'Date', render: (v) => v ? new Date(v).toLocaleDateString() : '—' },
  { key: 'totalAmount',   label: 'Total', render: (v) => `Rs. ${v}` },
  { key: 'paidAmount',    label: 'Paid',  render: (v) => `Rs. ${v}` },
  { key: 'paymentMethod', label: 'Payment', render: (v) => v || '—' },
  { key: 'status', label: 'Status', render: (v) => <span className={`badge badge--${v?.toLowerCase()}`}>{v}</span> },
  {
    key: 'actions', label: 'Actions', render: (_, row) => (
      <span onClick={(e) => e.stopPropagation()}><Link to={`/billing/${row.id}`} className="action-link action-link--view">View</Link></span>
    ),
  },
]

function BillingList() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [bills, setBills]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  useEffect(() => {
    billingService.getAll()
      .then((res) => setBills(res.data.data))
      .catch(() => setError('Could not load invoices. Is the backend running?'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = bills.filter((b) => b.patient?.name?.toLowerCase().includes(search.toLowerCase()))

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Billing</h1><p className="page-subtitle">Invoices and payments</p></div>
        <Button variant="primary" onClick={() => navigate('/billing/new')}>+ New Invoice</Button>
      </div>
      <div className="section-card">
        <div className="section-card-header">
          <input className="form-input search-input" placeholder="Search patient…" value={search} onChange={(e) => setSearch(e.target.value)} />
          <span className="record-count">{loading ? 'Loading…' : `${filtered.length} invoices`}</span>
        </div>
        {error && <p className="form-error">{error}</p>}
        <Table columns={columns} data={filtered} onRowClick={(row) => navigate(`/billing/${row.id}`)} />
      </div>
    </DashboardLayout>
  )
}
export default BillingList
