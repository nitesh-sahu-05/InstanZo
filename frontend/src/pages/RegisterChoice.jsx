import React from 'react'
import { Link } from 'react-router-dom'

const RegisterChoice = () => {
  return (
    <div className="auth-page">
      <div className="auth-card" role="main" aria-labelledby="choose-title">
        <div className="brand">
          <div className="logo">Z</div>
          <div>
            <div className="title" id="choose-title">Create an account</div>
            <div className="subtitle">Choose whether you want to register as a normal user or a food partner</div>
          </div>
        </div>

        <div className="form" style={{ gap: 16 }}>
          <Link to="/user/register" className="btn" style={{ display: 'block', textAlign: 'center' }}>
            Register as User
          </Link>

          <Link to="/food-partner/register" className="btn ghost" style={{ display: 'block', textAlign: 'center' }}>
            Register as Food Partner
          </Link>

          <div className="helper">
            Already have an account? <Link to="/user/login">User Login</Link> • <Link to="/food-partner/login">Partner Login</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegisterChoice