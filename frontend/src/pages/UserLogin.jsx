import axios from 'axios'
import React from 'react'
import { useNavigate } from 'react-router-dom';

const UserLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // safer access via currentTarget
    const form = e.currentTarget;
    const email = form.email?.value?.trim() || '';
    const password = form.password?.value || '';

    if (!email || !password) {
      console.error('Email or password missing');
      return;
    }

    try {
      const response = await axios.post('http://localhost:3000/api/auth/user/login', {
          email, password 
        },{
          withCredentials: true
        }
      );
      console.log(response.data);
      navigate("/home")
    } catch (err) {
      console.error('Login error:', err.response ?? err);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card" role="main" aria-labelledby="login-title">
        <div className="brand">
          <div className="logo">Z</div>
          <div>
            <div className="title" id="login-title">User Login</div>
            <div className="subtitle">Sign in to continue ordering</div>
          </div>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label>Email</label>
            <input type="email" name="email" placeholder="you@example.com" />
          </div>

          <div className="field">
            <label>Password</label>
            <input type="password" name="password" placeholder="Your password" />
          </div>

          <div className="actions">
            <button className="btn" type="submit">Login</button>
            <button className="btn ghost" type="button">Forgot?</button>
          </div>

          <div className="helper">New here? Create an account</div>
        </form>
      </div>
    </div>
  )
}

export default UserLogin