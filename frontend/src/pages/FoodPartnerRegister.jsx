import axios from 'axios';
import React, {  } from 'react'
import { Link, useNavigate } from 'react-router-dom' // added

const FoodPartnerRegister = () => {
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    // handle form submission logic here
    const name = e.target[0].value;
    const email = e.target[1].value;
    const contactName = e.target[2].value;
    const phone = e.target[3].value;
    const address = e.target[4].value;
    const password = e.target[5].value;

    const response = await axios.post('http://localhost:3000/api/auth/food-partner/register', {
        name, email, contactName, phone, address, password
    }, {
        withCredentials: true
      }
    );
    console.log(response.data);
    navigate("/create-food");

  }

  return (
    <div className="auth-page">
      <div className="auth-card" role="main" aria-labelledby="fp-register-title">
        <div className="brand">
          <div className="logo">FP</div>
          <div>
            <div className="title" id="fp-register-title">Food Partner Registration</div>
            <div className="subtitle">Create a partner account to manage your menu</div>
          </div>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label>Business Name</label>
            <input type="text" placeholder="Your restaurant or kitchen name" />
          </div>

          <div className="field">
            <label>Owner Email</label>
            <input type="email" placeholder="owner@example.com" />
          </div>

          <div className="field">
            <label>Contact Name</label>
            <input type="text" placeholder="Contact person's full name" />
          </div>

          <div className="field">
            <label>Phone Number</label>
            <input type="tel" placeholder="+91 98765 43210" />
          </div>

          <div className="field">
            <label>Address</label>
            <textarea placeholder="Street, City, State, ZIP" rows="3" style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid var(--input-border)', background: 'var(--input-bg)', color: 'var(--text)', resize: 'vertical' }} />
          </div>

          <div className="field">
            <label>Password</label>
            <input type="password" placeholder="Create a password" />
          </div>

          <div className="actions">
            <button className="btn" type="submit">Register</button>
            <button className="btn ghost" type="button">Documentation</button>
          </div>

          <div className="helper">
            Already partnered? <Link to="/food-partner/login">Login here</Link>
            <br />
            Or <Link to="/user/register">Register as User</Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default FoodPartnerRegister