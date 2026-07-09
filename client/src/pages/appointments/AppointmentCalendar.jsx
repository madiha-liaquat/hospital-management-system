import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import appointmentService from '../../services/appointmentService'

const todayISO = new Date().toISOString().slice(0, 10)

function AppointmentCalendar() {
  const navigate = useNavigate()
  const [todayEvents, setTodayEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  useEffect(() => {
    appointmentService.getAll({ date: todayISO })
      .then((res) => setTodayEvents(res.data.data))
      .catch(() => setError('Could not load today\'s appointments.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <h1 className="page-title">Appointment Calendar</h1>
          <p className="page-subtitle">Today's schedule — {new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <div className="page-header-actions">
          <Button variant="secondary" onClick={() => navigate('/appointments')}>List View</Button>
          <Button variant="primary" onClick={() => navigate('/appointments/new')}>+ New Appointment</Button>
        </div>
      </div>

      <div className="section-card" style={{ padding: 24, marginBottom: 24 }}>
        <div className="chart-placeholder" style={{ minHeight: 180 }}>
          <span />
          <p>Full calendar (react-big-calendar / FullCalendar) will be integrated here</p>
          <small>Supports month, week, and day views</small>
        </div>
      </div>

      <div className="section-card">
        <div className="section-card-header">
          <h2 className="section-card-title">Today's Appointments</h2>
          <span className="record-count">{loading ? 'Loading…' : `${todayEvents.length} scheduled`}</span>
        </div>

        {error && <p className="form-error" style={{ margin: '0 20px 16px' }}>{error}</p>}

        <div style={{ padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {!loading && todayEvents.length === 0 && (
            <p className="page-subtitle" style={{ padding: '12px 0' }}>No appointments scheduled for today.</p>
          )}
          {todayEvents.map((ev) => (
            <div key={ev.id} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 16px', background: '#f8fafc', borderRadius: 8, border: '1px solid #e2e8f0' }}>
              <span style={{ fontWeight: 700, minWidth: 90 }}>{ev.time}</span>
              <div style={{ flex: 1 }}>
                <span style={{ fontWeight: 600 }}>{ev.patient?.name || '—'}</span>
                <span style={{ color: '#64748b', marginLeft: 8 }}>with {ev.doctor?.name || '—'}</span>
              </div>
              <span className={`badge badge--${ev.status?.toLowerCase()}`}>{ev.status}</span>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}

export default AppointmentCalendar
