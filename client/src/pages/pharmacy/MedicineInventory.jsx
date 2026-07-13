import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'
import pharmacyService from '../../services/pharmacyService'

const columns = [
  { key: 'id',         label: 'ID', width: 60 },
  { key: 'name',       label: 'Medicine'  },
  { key: 'category',   label: 'Category'  },
  { key: 'stockQty',   label: 'Stock', render: (v) => <span style={{ color: v < 20 ? '#dc2626' : '#16a34a', fontWeight: 600 }}>{v}</span> },
  { key: 'unitPrice',  label: 'Unit Price', render: (v) => `Rs. ${v}` },
  { key: 'expiryDate', label: 'Expiry', render: (v) => v ? new Date(v).toLocaleDateString() : '—' },
  { key: 'supplier',   label: 'Supplier' },
  {
    key: 'actions', label: 'Actions', render: (_, row) => (
      <div className="table-actions" onClick={(e) => e.stopPropagation()}>
        <Link to={`/pharmacy/medicines/${row.id}/edit`} className="action-link action-link--edit">Edit</Link>
      </div>
    ),
  },
]

function MedicineInventory() {
  const navigate = useNavigate()
  const [search, setSearch]     = useState('')
  const [medicines, setMedicines] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState('')

  useEffect(() => {
    pharmacyService.getMedicines()
      .then((res) => setMedicines(res.data.data))
      .catch(() => setError('Could not load medicines. Is the backend running?'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = medicines.filter((m) =>
    m.name?.toLowerCase().includes(search.toLowerCase()) ||
    m.category?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Medicine Inventory</h1><p className="page-subtitle">Stock management</p></div>
        <div className="page-header-actions">
          <Button variant="secondary" onClick={() => navigate('/pharmacy/sales')}>Record Sale</Button>
          <Button variant="primary" onClick={() => navigate('/pharmacy/medicines/new')}>+ Add Medicine</Button>
        </div>
      </div>
      <div className="section-card">
        <div className="section-card-header">
          <input className="form-input search-input" placeholder="Search medicine or category…" value={search} onChange={(e) => setSearch(e.target.value)} />
          <span className="record-count">{loading ? 'Loading…' : `${filtered.length} items`}</span>
        </div>
        {error && <p className="form-error">{error}</p>}
        <Table columns={columns} data={filtered} />
      </div>
    </DashboardLayout>
  )
}
export default MedicineInventory
