import React, { useState, useEffect } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import reportService from '../../services/reportService'

function BarList({ data = [], labelKey, valueKey, color = '#2563eb', formatValue = (v) => v }) {
  if (!data || data.length === 0) return <p className="page-subtitle" style={{ padding: '12px 0' }}>No data yet for this range.</p>
  const max = Math.max(1, ...data.map((d) => Number(d[valueKey]) || 0))
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {data.map((d, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 110, fontSize: 12.5, color: '#64748b', flexShrink: 0 }}>{d[labelKey]}</span>
          <div style={{ flex: 1, background: '#f1f5f9', borderRadius: 6, overflow: 'hidden', height: 18 }}>
            <div style={{ width: `${(Number(d[valueKey]) / max) * 100}%`, background: typeof color === 'function' ? color(d) : color, height: '100%', borderRadius: 6, transition: 'width .3s' }} />
          </div>
          <span style={{ width: 70, fontSize: 12.5, fontWeight: 700, textAlign: 'right' }}>{formatValue(d[valueKey])}</span>
        </div>
      ))}
    </div>
  )
}

function ReportsDashboard() {
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate]     = useState('')
  const [department, setDepartment] = useState('All')
  const [departments, setDepartments] = useState(['All'])

  const [patientData, setPatientData]         = useState(null)
  const [revenueData, setRevenueData]         = useState(null)
  const [doctorData, setDoctorData]           = useState(null)
  const [appointmentData, setAppointmentData] = useState(null)
  const [pharmacyData, setPharmacyData]       = useState(null)
  const [loading, setLoading]                 = useState(true)
  const [error, setError]                     = useState('')

  const loadReports = () => {
    setLoading(true)
    setError('')
    const params = { startDate: startDate || undefined, endDate: endDate || undefined }
    Promise.all([
      reportService.getPatientReport(params),
      reportService.getRevenueReport(params),
      reportService.getDoctorReport({ department }),
      reportService.getAppointmentReport(params),
      reportService.getPharmacyReport(),
    ])
      .then(([pRes, rRes, dRes, aRes, phRes]) => {
        setPatientData(pRes.data.data)
        setRevenueData(rRes.data.data)
        setDoctorData(dRes.data.data)
        setAppointmentData(aRes.data.data)
        setPharmacyData(phRes.data.data)
        const depts = ['All', ...new Set(dRes.data.data.doctors.map((d) => d.department).filter(Boolean))]
        setDepartments(depts)
      })
      .catch(() => setError('Could not load reports. Is the backend running?'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { loadReports() }, []) // eslint-disable-line

  if (loading) return <DashboardLayout><p className="page-subtitle">Loading reports…</p></DashboardLayout>

  if (error || !patientData || !revenueData || !doctorData || !appointmentData || !pharmacyData) {
    return (
      <DashboardLayout>
        <p className="form-error">{error || 'Could not load report data.'}</p>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">Reports & Analytics</h1><p className="page-subtitle">Hospital-wide performance insights</p></div>
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="section-card" style={{ padding: 20, marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div className="form-group"><label className="form-label">From Date</label><input type="date" className="form-input" value={startDate} onChange={(e) => setStartDate(e.target.value)} /></div>
          <div className="form-group"><label className="form-label">To Date</label><input type="date" className="form-input" value={endDate} onChange={(e) => setEndDate(e.target.value)} /></div>
          <div className="form-group">
            <label className="form-label">Department</label>
            <select className="form-input" value={department} onChange={(e) => setDepartment(e.target.value)}>
              {departments.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <Button variant="primary" onClick={loadReports}>Apply Filters</Button>
        </div>
      </div>

      <div className="stats-grid" style={{ marginBottom: 24 }}>
        {[
          { label: 'Total Patients', value: patientData.totalPatients },
          { label: 'Revenue Collected', value: `Rs. ${revenueData.totalCollected}` },
          { label: 'Outstanding', value: `Rs. ${revenueData.outstanding}` },
          { label: 'Total Appointments', value: appointmentData.total },
        ].map((s) => (
          <div key={s.label} className="stat-card"><div className="stat-card-body"><p className="stat-card-title">{s.label}</p><p className="stat-card-value">{s.value}</p></div></div>
        ))}
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-card-header"><h3 className="chart-card-title">Patient Registrations (Monthly)</h3></div>
          <div className="chart-card-body">
            <BarList data={patientData.monthly} labelKey="month" valueKey="count" color="#2563eb" />
          </div>
        </div>
        <div className="chart-card">
          <div className="chart-card-header"><h3 className="chart-card-title">Revenue Overview</h3></div>
          <div className="chart-card-body">
            <BarList data={revenueData.monthly} labelKey="month" valueKey="revenue" color="#16a34a" formatValue={(v) => `Rs. ${Number(v).toFixed(0)}`} />
          </div>
        </div>
        <div className="chart-card">
          <div className="chart-card-header"><h3 className="chart-card-title">Department Performance (OPD visits)</h3></div>
          <div className="chart-card-body">
            <BarList
              data={Object.entries(doctorData.byDepartment).map(([name, count]) => ({ name, count }))}
              labelKey="name" valueKey="count" color="#f59e0b"
            />
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="chart-card">
          <div className="chart-card-header"><h3 className="chart-card-title">Appointment Status Distribution</h3></div>
          <div className="chart-card-body">
            <BarList data={appointmentData.byStatus} labelKey="status" valueKey="count" color="#8b5cf6" />
          </div>
        </div>
        <div className="chart-card">
          <div className="chart-card-header"><h3 className="chart-card-title">Pharmacy Stock Levels</h3></div>
          <div className="chart-card-body">
            <BarList
              data={pharmacyData.medicines.slice(0, 8)}
              labelKey="name" valueKey="stockQty"
              color={(d) => d.stockQty < 20 ? '#dc2626' : '#2563eb'}
            />
            {pharmacyData.lowStock.length > 0 && (
              <p style={{ marginTop: 12, fontSize: 12.5, color: '#dc2626' }}>{pharmacyData.lowStock.length} medicine(s) below 20 units — restock soon.</p>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
export default ReportsDashboard
