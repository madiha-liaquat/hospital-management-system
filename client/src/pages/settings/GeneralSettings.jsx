import React, { useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'

function GeneralSettings() {
  const [form, setForm] = useState({
    hospitalName: 'HealthPlan Hub Medical Centre',
    address: '123, Healthcare Avenue, Mumbai, Maharashtra 400001',
    phone: '022-12345678',
    email: 'info@healthplanhub.com',
    website: 'www.healthplanhub.com',
    registrationNo: 'MH-HOSP-2018-001',
  })
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = e => { e.preventDefault(); alert('Settings saved!') }

  return (
    <DashboardLayout>
      <div className="page-header">
        <div><h1 className="page-title">General Settings</h1><p className="page-subtitle">Hospital profile and configuration</p></div>
      </div>
      <div className="section-card" style={{ padding: 24 }}>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {[
              { name: 'hospitalName',   label: 'Hospital Name *'       },
              { name: 'phone',          label: 'Phone Number'          },
              { name: 'email',          label: 'Email Address'         },
              { name: 'website',        label: 'Website'               },
              { name: 'registrationNo', label: 'Registration Number'   },
            ].map(f => (
              <div className="form-group" key={f.name}>
                <label className="form-label">{f.label}</label>
                <input name={f.name} className="form-input" value={form[f.name]} onChange={handleChange} />
              </div>
            ))}
            <div className="form-group form-group--full">
              <label className="form-label">Address</label>
              <textarea name="address" className="form-input form-textarea" rows={3} value={form.address} onChange={handleChange} />
            </div>
          </div>
          <div className="form-actions">
            <Button type="submit" variant="primary">Save Settings</Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
export default GeneralSettings
