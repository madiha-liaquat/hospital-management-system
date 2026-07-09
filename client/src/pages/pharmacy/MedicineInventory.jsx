import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Table from '../../components/common/Table'
import Button from '../../components/common/Button'

const DUMMY = [
  { id: 'M001', name: 'Paracetamol 500mg', category: 'Analgesic',    stock: 450, unitPrice: '₹2',   expiryDate: '2025-12-01', supplier: 'MediCorp'   },
  { id: 'M002', name: 'Amlodipine 5mg',    category: 'Cardiac',      stock: 120, unitPrice: '₹8',   expiryDate: '2025-08-15', supplier: 'PharmaPlus' },
  { id: 'M003', name: 'Metformin 500mg',   category: 'Diabetic',     stock: 200, unitPrice: '₹5',   expiryDate: '2025-10-20', supplier: 'MediCorp'   },
  { id: 'M004', name: 'Amoxicillin 250mg', category: 'Antibiotic',   stock: 18,  unitPrice: '₹12',  expiryDate: '2024-09-30', supplier: 'HealthDist' },
  { id: 'M005', name: 'Aspirin 75mg',      category: 'Analgesic',    stock: 300, unitPrice: '₹1.5', expiryDate: '2026-01-10', supplier: 'PharmaPlus' },
]

const columns = [
  { key: 'id',         label: 'ID'        },
  { key: 'name',       label: 'Medicine'  },
  { key: 'category',   label: 'Category'  },
  { key: 'stock',      label: 'Stock',    render: (v) => <span style={{ color: v < 20 ? '#dc2626' : '#16a34a', fontWeight: 600 }}>{v}</span> },
  { key: 'unitPrice',  label: 'Unit Price' },
  { key: 'expiryDate', label: 'Expiry'    },
  { key: 'supplier',   label: 'Supplier'  },
  { key: 'actions', label: 'Actions', render: (_, row) => (
    <div className="table-actions">
      <a href={`/pharmacy/medicines/${row.id}/edit`} className="action-link action-link--edit">Edit</a>
    </div>
  )},
]

function MedicineInventory() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const filtered = DUMMY.filter(m => m.name.toLowerCase().includes(search.toLowerCase()) || m.category.toLowerCase().includes(search.toLowerCase()))
  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Medicine Inventory</h1><p className="page-subtitle">Stock management</p></div>
        <div className="page-header-actions">
          <Button variant="secondary" onClick={() => navigate('/pharmacy/sales')}>💊 Record Sale</Button>
          <Button variant="primary" onClick={() => navigate('/pharmacy/medicines/new')}>+ Add Medicine</Button>
        </div>
      </div>
      <div className="section-card">
        <div className="section-card-header">
          <input className="form-input search-input" placeholder="Search medicine or category…" value={search} onChange={e => setSearch(e.target.value)} />
          <span className="record-count">{filtered.length} items</span>
        </div>
        <Table columns={columns} data={filtered} />
      </div>
    </DashboardLayout>
  )
}
export default MedicineInventory
