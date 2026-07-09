import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../../components/layout/AuthLayout'
import Button from '../../components/common/Button'

function ForgotPassword() {
  const [email, setEmail]       = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: wire to API
    setSubmitted(true)
  }

  return (
    <AuthLayout>
      <div className="login-form-container">
        <h2 className="login-title">Reset Password</h2>
        {submitted ? (
          <div className="form-success">
            <p>Check your inbox — a reset link has been sent to <strong>{email}</strong>.</p>
            <Link to="/login" className="forgot-password-link" style={{ marginTop: 16, display: 'inline-block' }}>
              ← Back to Login
            </Link>
          </div>
        ) : (
          <form className="login-form" onSubmit={handleSubmit}>
            <p className="login-subtitle">Enter your email and we'll send a reset link.</p>
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input
                type="email"
                id="email"
                className="form-input"
                placeholder="admin@hospital.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <Button type="submit" variant="primary" size="lg" className="login-submit-btn">
              Send Reset Link
            </Button>
            <Link to="/login" className="forgot-password-link" style={{ textAlign: 'center', display: 'block', marginTop: 12 }}>
              ← Back to Login
            </Link>
          </form>
        )}
      </div>
    </AuthLayout>
  )
}

export default ForgotPassword
