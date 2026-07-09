import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import patientService from '../../services/patientService'

const EMPTY_FORM = {
  name: '', age: '', gender: '', phone: '', address: '',
  bloodGroup: '', emergencyContact: '', medicalHistory: '',
}

function PatientForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = Boolean(id)

  const [formData, setFormData] = useState(EMPTY_FORM)
  const [errors, setErrors]     = useState({})
  const [loading, setLoading]   = useState(isEditing)
  const [saving, setSaving]     = useState(false)
  const [apiError, setApiError] = useState('')

  useEffect(() => {
    if (!isEditing) return
    patientService.getById(id)
      .then((res) => setFormData(res.data.data))
      .catch(() => setApiError('Could not load patient record.'))
      .finally(() => setLoading(false))
  }, [id, isEditing])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name?.trim())  newErrors.name  = 'Name is required'
    if (!formData.age)           newErrors.age   = 'Age is required'
    if (!formData.gender)        newErrors.gender = 'Gender is required'
    if (!formData.phone?.trim()) newErrors.phone = 'Phone is required'
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }

    setSaving(true)
    setApiError('')
    try {
      if (isEditing) {
        await patientService.update(id, formData)
      } else {
        await patientService.create(formData)
      }
      navigate('/patients')
    } catch (err) {
      setApiError(err.response?.data?.message || 'Something went wrong while saving.')
    } finally {
      setSaving(false)
    }
  }

  const fields = [
    { name: 'name',             label: 'Full Name *',         type: 'text',   placeholder: 'Enter full name'       },
    { name: 'age',              label: 'Age *',               type: 'number', placeholder: 'e.g. 35'               },
    { name: 'phone',            label: 'Phone Number *',      type: 'tel',    placeholder: '10-digit mobile number' },
    { name: 'emergencyContact', label: 'Emergency Contact',   type: 'tel',    placeholder: 'Emergency phone'        },
    { name: 'address',          label: 'Address',             type: 'text',   placeholder: 'Street, City, State'    },
  ]

  if (loading) {
    return (
      <DashboardLayout>
        <p className="page-subtitle">Loading patient record…</p>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <h1 className="page-title">{isEditing ? 'Edit Patient' : 'Add New Patient'}</h1>
          <p className="page-subtitle">{isEditing ? `Editing record for ${formData.name}` : 'Register a new patient'}</p>
        </div>
        <Button variant="secondary" onClick={() => navigate('/patients')}>
          ← Back
        </Button>
      </div>

      <div className="section-card">
        {apiError && <p className="form-error">{apiError}</p>}

        <form className="patient-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            {fields.map((f) => (
              <div className="form-group" key={f.name}>
                <label htmlFor={f.name} className="form-label">{f.label}</label>
                <input
                  type={f.type}
                  id={f.name}
                  name={f.name}
                  className={`form-input${errors[f.name] ? ' form-input--error' : ''}`}
                  placeholder={f.placeholder}
                  value={formData[f.name] ?? ''}
                  onChange={handleChange}
                />
                {errors[f.name] && <p className="form-error-text">{errors[f.name]}</p>}
              </div>
            ))}

            <div className="form-group">
              <label htmlFor="gender" className="form-label">Gender *</label>
              <select
                id="gender" name="gender"
                className={`form-input${errors.gender ? ' form-input--error' : ''}`}
                value={formData.gender ?? ''}
                onChange={handleChange}
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {errors.gender && <p className="form-error-text">{errors.gender}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="bloodGroup" className="form-label">Blood Group</label>
              <select
                id="bloodGroup" name="bloodGroup"
                className="form-input"
                value={formData.bloodGroup ?? ''}
                onChange={handleChange}
              >
                <option value="">Select blood group</option>
                {['A+','A-','B+','B-','O+','O-','AB+','AB-'].map(bg => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group form-group--full">
            <label htmlFor="medicalHistory" className="form-label">Medical History / Notes</label>
            <textarea
              id="medicalHistory" name="medicalHistory"
              className="form-input form-textarea"
              placeholder="Previous diagnoses, allergies, chronic conditions…"
              rows={4}
              value={formData.medicalHistory ?? ''}
              onChange={handleChange}
            />
          </div>

          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate('/patients')}>Cancel</Button>
            <Button type="submit" variant="primary" disabled={saving}>
              {saving ? 'Saving…' : isEditing ? 'Update Patient' : 'Save Patient'}
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}

export default PatientForm
