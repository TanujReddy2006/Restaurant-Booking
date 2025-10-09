// AddRestaurant.jsx - New component for adding restaurants
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './AddRestaurant.css'

function AddRestaurant() {
  const navigate = useNavigate();
  const [newRestaurant, setNewRestaurant] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAddRestaurant = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:5000/api/add-restaurant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newRestaurant),
      });
      if (!response.ok) {
        throw new Error("Failed to add restaurant");
      }
      const data = await response.json();
      alert(data.message || 'Restaurant added successfully!');
      setNewRestaurant({ name: '', email: '' });
      navigate('/admin'); // Redirect back to admin panel after success
    } catch (err) {
      console.error("Error adding restaurant:", err);
      setError("Failed to add restaurant. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-restaurant-container">
      <h1>Add New Restaurant</h1>
      <form onSubmit={handleAddRestaurant} className="add-restaurant-form">
        <input
          type="text"
          placeholder="Restaurant Name"
          value={newRestaurant.name}
          onChange={(e) => setNewRestaurant({ ...newRestaurant, name: e.target.value })}
          required
          disabled={loading}
        />
        <input
          type="email"
          placeholder="Restaurant Email"
          value={newRestaurant.email}
          onChange={(e) => setNewRestaurant({ ...newRestaurant, email: e.target.value })}
          required
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add Restaurant'}
        </button>
      </form>
      {error && <p className="error-message">{error}</p>}
      <button onClick={() => navigate('/admin')} className="back-btn">
        Back to Admin Panel
      </button>
    </div>
  );
}

export default AddRestaurant;