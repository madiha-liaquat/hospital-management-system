import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/common/Button'
import doctorService from '../../services/doctorService'

const EMPTY_FORM = {
  name: '', specialization: '', phone: '', email: '',
  qualification: '', experience: '', consultationFee: '',
}

function DoctorForm() {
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
    doctorService.getById(id)
      .then((res) => setFormData(res.data.data))
      .catch(() => setApiError('Could not load doctor record.'))
      .finally(() => setLoading(false))
  }, [id, isEditing])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name?.trim())           newErrors.name = 'Name is required'
    if (!formData.specialization?.trim()) newErrors.specialization = 'Specialization is required'
    if (!formData.phone?.trim())          newErrors.phone = 'Phone is required'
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
        await doctorService.update(id, formData)
      } else {
        await doctorService.create(formData)
      }
      navigate('/doctors')
    } catch (err) {
      setApiError(err.response?.data?.message || 'Something went wrong while saving.')
    } finally {
      setSaving(false)
    }
  }

  const fields = [
    { name: 'name',             label: 'Full Name *',        type: 'text',   placeholder: 'e.g. Dr. Ramesh Sharma' },
    { name: 'specialization',   label: 'Specialization *',   type: 'text',   placeholder: 'e.g. Cardiology'        },
    { name: 'phone',            label: 'Phone *',            type: 'tel',    placeholder: '10-digit mobile number' },
    { name: 'email',            label: 'Email',              type: 'email',  placeholder: 'doctor@hospital.com'    },
    { name: 'qualification',    label: 'Qualification',      type: 'text',   placeholder: 'e.g. MBBS, MD'          },
    { name: 'experience',       label: 'Experience (years)', type: 'number', placeholder: 'e.g. 12'                },
    { name: 'consultationFee',  label: 'Consultation Fee',   type: 'number', placeholder: 'e.g. 500'               },
  ]

  if (loading) {
    return (
      <DashboardLayout>
        <p className="page-subtitle">Loading doctor record…</p>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <h1 className="page-title">{isEditing ? 'Edit Doctor' : 'Add New Doctor'}</h1>
          <p className="page-subtitle">{isEditing ? `Editing record for ${formData.name}` : 'Register a new doctor'}</p>
        </div>
        <Button variant="secondary" onClick={() => navigate('/doctors')}>← Back</Button>
      </div>

      <div className="section-card">
        {apiError && <p className="form-error">{apiError}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {fields.map((f) => (
              <div className="form-group" key={f.name}>
                <label className="form-label">{f.label}</label>
                <input
                  type={f.type}
                  name={f.name}
                  className={`form-input${errors[f.name] ? ' form-input--error' : ''}`}
                  placeholder={f.placeholder}
                  value={formData[f.name] ?? ''}
                  onChange={handleChange}
                />
                {errors[f.name] && <p className="form-error-text">{errors[f.name]}</p>}
              </div>
            ))}
          </div>

          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate('/doctors')}>Cancel</Button>
            <Button type="submit" variant="primary" disabled={saving}>
              {saving ? 'Saving…' : isEditing ? 'Update Doctor' : 'Save Doctor'}
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}

export default DoctorForm
