import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import StatCard from '../../components/common/StatCard'
import Table from '../../components/common/Table'
import dashboardService from '../../services/dashboardService'

function MiniBarChart({ data = [], labelKey, valueKey, color = '#2563eb' }) {
  if (!data || data.length === 0) return <p className="page-subtitle" style={{ padding: '12px 0' }}>No data yet.</p>
  const max = Math.max(1, ...data.map((d) => Number(d[valueKey]) || 0))
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 140, padding: '0 4px' }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          <div style={{ width: '100%', height: `${(Number(d[valueKey]) / max) * 100}px`, background: color, borderRadius: '4px 4px 0 0', minHeight: 3 }} />
          <span style={{ fontSize: 10.5, color: '#94a3b8' }}>{d[labelKey]?.slice(5) || d[labelKey]}</span>
        </div>
      ))}
    </div>
  )
}

function GenderPie({ data = [] }) {
  if (!data || data.length === 0) return <p className="page-subtitle" style={{ padding: '12px 0' }}>No patients yet.</p>
  const total = data.reduce((sum, d) => sum + Number(d.count), 0)
  const colors = { male: '#2563eb', female: '#ec4899', other: '#94a3b8' }
  if (total === 0) return <p className="page-subtitle" style={{ padding: '12px 0' }}>No patients yet.</p>
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {data.map((d) => (
        <div key={d.gender} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 60, fontSize: 12.5, textTransform: 'capitalize', color: '#64748b' }}>{d.gender || 'N/A'}</span>
          <div style={{ flex: 1, background: '#f1f5f9', borderRadius: 6, overflow: 'hidden', height: 16 }}>
            <div style={{ width: `${(Number(d.count) / total) * 100}%`, background: colors[d.gender] || '#94a3b8', height: '100%' }} />
          </div>
          <span style={{ width: 40, fontSize: 12.5, fontWeight: 700, textAlign: 'right' }}>{Math.round((Number(d.count) / total) * 100)}%</span>
        </div>
      ))}
    </div>
  )
}

const appointmentColumns = [
  { key: 'patient', label: 'Patient' },
  { key: 'doctor',  label: 'Doctor'  },
  { key: 'time',    label: 'Time'    },
  { key: 'status',  label: 'Status', render: (v) => <span className={`badge badge--${v?.toLowerCase()}`}>{v}</span> },
]

function Dashboard() {
  const [stats, setStats]   = useState(null)
  const [charts, setCharts] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  useEffect(() => {
    Promise.all([dashboardService.getStats(), dashboardService.getCharts()])
      .then(([sRes, cRes]) => { setStats(sRes.data.data); setCharts(cRes.data.data) })
      .catch(() => setError('Could not load dashboard. Is the backend running?'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <DashboardLayout><p className="page-subtitle">Loading dashboard…</p></DashboardLayout>
  if (error || !stats) {
    return <DashboardLayout><p className="form-error">{error}</p></DashboardLayout>
  }

  const statCards = [
    { title: 'Total Patients',       value: stats.totalPatients,      icon: '', color: '#2563eb', trend: stats.patientsTrend },
    { title: "Today's Appointments", value: stats.todaysAppointments, icon: '', color: '#0891b2', trend: stats.appointmentsTrend },
    { title: 'OPD Today',            value: stats.opdToday,           icon: '', color: '#16a34a', trend: stats.opdTrend },
    { title: 'Total Revenue',        value: `Rs. ${stats.totalRevenue}`, icon: '', color: '#dc2626', trend: stats.revenueTrend },
  ]

  return (
    <DashboardLayout>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Welcome back! Here's what's happening today.</p>
      </div>

      <div className="stats-grid">
        {statCards.map((s) => <StatCard key={s.title} {...s} />)}
      </div>

      <div className="charts-grid">
        <div className="chart-card chart-card--wide">
          <div className="chart-card-header"><h3 className="chart-card-title">OPD Summary (Last 7 Days)</h3></div>
          <div className="chart-card-body"><MiniBarChart data={charts.opdSummary} labelKey="date" valueKey="count" color="#2563eb" /></div>
        </div>
        <div className="chart-card">
          <div className="chart-card-header"><h3 className="chart-card-title">Patient Gender Distribution</h3></div>
          <div className="chart-card-body"><GenderPie data={charts.genderCounts} /></div>
        </div>
        <div className="chart-card">
          <div className="chart-card-header"><h3 className="chart-card-title">Revenue Overview (6 Months)</h3></div>
          <div className="chart-card-body"><MiniBarChart data={charts.revenueOverview} labelKey="month" valueKey="revenue" color="#16a34a" /></div>
        </div>
      </div>

      <div className="section-card">
        <div className="section-card-header">
          <h2 className="section-card-title">Recent Appointments</h2>
          <Link to="/appointments" className="section-card-link">View all →</Link>
        </div>
        <Table columns={appointmentColumns} data={charts.recentAppointments} />
      </div>
    </DashboardLayout>
  )
}

export default Dashboard
