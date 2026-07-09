import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import AuthLayout from '../../components/layout/AuthLayout'
import Button from '../../components/common/Button'

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    // TODO: Replace with actual API call
    // Dummy login logic for now
    if (formData.email && formData.password) {
      const dummyUser = {
        id: 1,
        name: 'Dr. Admin',
        email: formData.email,
        role: 'admin',
      }
      const dummyToken = 'dummy-jwt-token-12345'
      login(dummyUser, dummyToken)
      navigate('/dashboard')
    } else {
      setError('Please enter both email and password.')
    }
  }

  return (
    <AuthLayout>
      <div className="login-form-container">
        <h2 className="login-title">Welcome Back</h2>
        <p className="login-subtitle">Sign in to your account</p>
        <form className="login-form" onSubmit={handleSubmit}>
          {error && <div className="form-error">{error}</div>}
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              placeholder="admin@hospital.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-input"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-footer">
            <a href="/forgot-password" className="forgot-password-link">
              Forgot password?
            </a>
          </div>
          <Button type="submit" variant="primary" size="lg" className="login-submit-btn">
            Sign In
          </Button>
        </form>
      </div>
    </AuthLayout>
  )
}

export default Login
