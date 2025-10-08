// src/components/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // <-- import useNavigate

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [message, setMessage] = useState('');
  const navigate = useNavigate(); // <-- initialize navigate

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Logging in...');

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        // Save token if using JWT
        if (data.token) localStorage.setItem('token', data.token);

        // Save user data for navigation (assuming backend returns { user: { name, email, role } })
        if (data.user) {
          localStorage.setItem('user', JSON.stringify(data.user));
        }

        setMessage('Login successful! Redirecting to home...');
        
        // Redirect to /home after successful login
        navigate('/home');
      } else {
        setMessage(`Login failed. ${data.message || 'Invalid email or password.'}`);
      }

    } catch (error) {
      console.error('Fetch error:', error);
      setMessage('Login failed. Could not connect to the server.');
    }
  };

  return (
    <div className="auth-container">
      <h2>Customer Login</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
          className="auth-input"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          className="auth-input"
        />

        <button type="submit" className="auth-button">Login</button>
      </form>

      {message && <p className="auth-message">{message}</p>}
      <p className="auth-link-text">
        Already have an account? <a href="/">regester here</a>
      </p>
    </div>
  );
}

export default Login;