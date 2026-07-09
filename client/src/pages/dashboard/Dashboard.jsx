import React from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import StatCard from '../../components/common/StatCard'
import ChartCard from '../../components/common/ChartCard'
import Table from '../../components/common/Table'

const stats = [
  { title: 'Total Patients',       value: '1,284',  icon: '🧑‍⚕️', color: '#4f46e5', trend: 12  },
  { title: "Today's Appointments", value: '38',     icon: '📅',   color: '#0891b2', trend: 5   },
  { title: 'OPD Today',            value: '24',     icon: '🏥',   color: '#16a34a', trend: -3  },
  { title: 'Total Revenue',        value: '₹2.4L',  icon: '💰',   color: '#dc2626', trend: 8   },
]

const recentAppointments = [
  { id: 1, patient: 'Rohan Mehta',   doctor: 'Dr. Sharma',  time: '09:00 AM', status: 'Confirmed'  },
  { id: 2, patient: 'Priya Singh',   doctor: 'Dr. Kapoor',  time: '09:30 AM', status: 'Pending'    },
  { id: 3, patient: 'Amit Verma',    doctor: 'Dr. Sharma',  time: '10:00 AM', status: 'Confirmed'  },
  { id: 4, patient: 'Sunita Patel',  doctor: 'Dr. Gupta',   time: '10:30 AM', status: 'Completed'  },
  { id: 5, patient: 'Vikram Rao',    doctor: 'Dr. Kapoor',  time: '11:00 AM', status: 'Cancelled'  },
]

const appointmentColumns = [
  { key: 'patient', label: 'Patient'  },
  { key: 'doctor',  label: 'Doctor'   },
  { key: 'time',    label: 'Time'     },
  {
    key: 'status',
    label: 'Status',
    render: (val) => (
      <span className={`badge badge--${val.toLowerCase()}`}>{val}</span>
    ),
  },
]

function Dashboard() {
  return (
    <DashboardLayout>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        {stats.map((s) => (
          <StatCard key={s.title} {...s} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="charts-grid">
        <ChartCard title="OPD Summary (This Week)" className="chart-card--wide">
          <div className="chart-placeholder">
            <span style={{ fontSize: 48 }}>📈</span>
            <p>Line chart — OPD visits per day</p>
            <small>Recharts / Chart.js will be wired here</small>
          </div>
        </ChartCard>

        <ChartCard title="Patient Gender Distribution">
          <div className="chart-placeholder">
            <span style={{ fontSize: 48 }}>🥧</span>
            <p>Pie chart — Male / Female / Other</p>
          </div>
        </ChartCard>

        <ChartCard title="Revenue Overview (Monthly)">
          <div className="chart-placeholder">
            <span style={{ fontSize: 48 }}>📊</span>
            <p>Bar chart — Revenue per month</p>
          </div>
        </ChartCard>
      </div>

      {/* Recent Appointments */}
      <div className="section-card">
        <div className="section-card-header">
          <h2 className="section-card-title">Recent Appointments</h2>
          <a href="/appointments" className="section-card-link">View all →</a>
        </div>
        <Table columns={appointmentColumns} data={recentAppointments} />
      </div>
    </DashboardLayout>
  )
}

export default Dashboard
