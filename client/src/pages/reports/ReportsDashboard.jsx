import React, { useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import ChartCard from '../../components/common/ChartCard'

const DEPARTMENTS = ['All', 'Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics']

function ReportsDashboard() {
  const [department, setDepartment] = useState('All')
  const [startDate, setStartDate]   = useState('2024-01-01')
  const [endDate, setEndDate]       = useState('2024-12-31')

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Reports & Analytics</h1><p className="page-subtitle">Hospital-wide performance insights</p></div>
        <div className="page-header-actions">
          <Button variant="secondary">📄 Export PDF</Button>
          <Button variant="secondary">📊 Export Excel</Button>
        </div>
      </div>

      <div className="section-card" style={{ padding: 20, marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div className="form-group"><label className="form-label">From Date</label><input type="date" className="form-input" value={startDate} onChange={e => setStartDate(e.target.value)} /></div>
          <div className="form-group"><label className="form-label">To Date</label><input type="date" className="form-input" value={endDate} onChange={e => setEndDate(e.target.value)} /></div>
          <div className="form-group">
            <label className="form-label">Department</label>
            <select className="form-input" value={department} onChange={e => setDepartment(e.target.value)}>
              {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
          <Button variant="primary">Apply Filters</Button>
        </div>
      </div>

      <div className="charts-grid">
        <ChartCard title="Patient Registrations (Monthly)">
          <div className="chart-placeholder"><span style={{ fontSize: 40 }}>📈</span><p>Bar chart — patients per month</p></div>
        </ChartCard>
        <ChartCard title="Revenue Overview">
          <div className="chart-placeholder"><span style={{ fontSize: 40 }}>💰</span><p>Line chart — revenue trend</p></div>
        </ChartCard>
        <ChartCard title="Department Performance">
          <div className="chart-placeholder"><span style={{ fontSize: 40 }}>🏥</span><p>Pie chart — visits by dept</p></div>
        </ChartCard>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <ChartCard title="Appointment Status Distribution">
          <div className="chart-placeholder"><span style={{ fontSize: 40 }}>📅</span><p>Donut chart</p></div>
        </ChartCard>
        <ChartCard title="Pharmacy Stock Levels">
          <div className="chart-placeholder"><span style={{ fontSize: 40 }}>💊</span><p>Bar chart — stock per medicine</p></div>
        </ChartCard>
      </div>
    </DashboardLayout>
  )
}
export default ReportsDashboard
