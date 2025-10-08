import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: ""
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Load initial profile data from localStorage (set in login)
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setFormData({
        name: user.name || "",
        email: user.email || ""
      });
    } else {
      // If no user in localStorage, redirect to login
      navigate('/login');
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setMessage('Updating username...');
    try {
      const updateData = { email: formData.email, name: formData.name };
      console.log("Sending update data to backend:", updateData); // Debug log

      const response = await fetch('http://localhost:5000/api/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateData)
      });

      console.log("Backend response status:", response.status); // Debug log

      const data = await response.json();
      console.log("Backend response data:", data); // Debug log

      if (!response.ok) {
        throw new Error(data.message || 'Backend update failed');
      }

      // Update localStorage for UI sync
      localStorage.setItem('user', JSON.stringify(data.user));
      setMessage('Username updated successfully!');
    } catch (error) {
      console.error('Update error:', error.message); // Enhanced error log
      // Fallback to localStorage update
      const currentUser = JSON.parse(localStorage.getItem('user'));
      localStorage.setItem('user', JSON.stringify({ ...currentUser, name: formData.name }));
      setMessage('Updated locally (backend sync failed). Check console for details.');
    }
  };

  const handleCancel = () => {
    navigate("/home");
  };

  return (
    <div className="profile-container">
      <h1>Profile</h1>
      <p className="profile-subtitle">Update your username below.</p>
      
      {message && <p className={`profile-message ${message.includes('success') ? 'success' : 'error'}`}>{message}</p>}
      
      <form className="profile-form">
        <div className="form-group">
          <label htmlFor="name">Username (Full Name)</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            readOnly
            className="readonly-input"
          />
        </div>

        <div className="form-actions">
          <button type="button" className="save-btn" onClick={handleSave}>
            Save Changes
          </button>
          <button type="button" className="cancel-btn" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default Profile;