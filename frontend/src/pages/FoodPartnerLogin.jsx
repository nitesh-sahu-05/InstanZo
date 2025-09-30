import axios from 'axios';
import React from 'react'
import { useNavigate } from 'react-router-dom';

const FoodPartnerLogin = () => {
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    // handle form submission logic here
    const email = e.target[0].value;
    const password = e.target[1].value;

    const response = await axios.post('http://localhost:3000/api/auth/food-partner/login', {
      email,
      password
    }, {
      withCredentials: true
    });
    console.log(response.data);
    navigate("/create-food");
  }

  return (
    <div className="auth-page">
      <div className="auth-card" role="main" aria-labelledby="fp-login-title">
        <div className="brand">
          <div className="logo">FP</div>
          <div>
            <div className="title" id="fp-login-title">Food Partner Login</div>
            <div className="subtitle">Sign in to manage orders and menu</div>
          </div>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label>Email</label>
            <input type="email" placeholder="owner@example.com" />
          </div>

          <div className="field">
            <label>Password</label>
            <input type="password" placeholder="Your password" />
          </div>

          <div className="actions">
            <button className="btn" type="submit">Login</button>
            <button className="btn ghost" type="button">Help</button>
          </div>

          <div className="helper">New partner? Register your business</div>
        </form>
      </div>
    </div>
  )
}

export default FoodPartnerLogin