import axios from 'axios'
import React from 'react'
import { Link } from 'react-router-dom'  // added
import { useNavigate } from 'react-router-dom'

const UserRegister = () => {
    const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullName = e.target.fullName.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    const response = await axios.post('http://localhost:3000/api/auth/user/register', {
        fullName, email, password 
      },{
        withCredentials: true
      })
      console.log(response.data);
      navigate("/home")
  };

  return (
    <div className="auth-page">
      <div className="auth-card" role="main" aria-labelledby="register-title">
        <div className="brand">
          <div className="logo">Z</div>
          <div>
            <div className="title" id="register-title">User Registration</div>
            <div className="subtitle">Create your account to order from local restaurants</div>
          </div>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label>fullName</label>
            <input type="text" name="fullName" placeholder="Your full name" />
          </div>

          <div className="field">
            <label>Email</label>
            <input type="email" name="email" placeholder="you@example.com" />
          </div>

          <div className="field">
            <label>Password</label>
            <input type="password" name="password" placeholder="Choose a strong password" />
          </div>

          <div className="actions">
            <button className="btn" type="submit">Register</button>
            <button className="btn ghost" type="button">Use Google</button>
          </div>

          <div className="helper">
            Already have an account? <Link to="/user/login">Login</Link>
            <br />
            Or <Link to="/food-partner/register">Register as Food Partner</Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default UserRegister