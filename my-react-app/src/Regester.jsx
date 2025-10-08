// src/components/Register.jsx
import React, { useState } from 'react';
import './Auth.css'; // Import the CSS file

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Submitting registration...');
    
    try {
      const response = await fetch('http://localhost:5000/api/register', { // Your registration API endpoint
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setMessage('Registration successful! Please log in.');
        setFormData({ name: '', email: '', password: '' });
      } else {
        const errorData = await response.json();
        setMessage(`Registration failed: ${errorData.message || 'Server error'}`);
      }
      
    } catch (error) {
      console.error('Fetch error:', error);
      setMessage('Registration failed. Could not connect to the server.'); 
    }
  };

  return (
    <div className="auth-container">
      <h2>Customer Registration</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="auth-input"
        />
        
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
        
        <button type="submit" className="auth-button">Register</button>
      </form>
      {message && <p className="auth-message">{message}</p>}
      <p className="auth-link-text">
        Already have an account? <a href="/login">Login here</a>
      </p>
    </div>
  );
}

export default Register;