// AllBookings.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import './AllBookings.css';

function AllBookings() {
  const navigate = useNavigate();
  const [allBookings, setAllBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllBookings = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user || user.role !== "admin") {
        navigate("/login");
        return;
      }

      try {
        const response = await fetch("http://localhost:5000/api/all-bookings");
        if (!response.ok) {
          throw new Error("Failed to fetch all bookings");
        }
        const data = await response.json();
        setAllBookings(data.bookings || []);
      } catch (err) {
        console.error("Error fetching all bookings:", err);
        setError("Failed to load bookings. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchAllBookings();
  }, [navigate]);

  if (loading) {
    return <div>Loading all bookings...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "accepted": return "green";
      case "rejected": return "red";
      case "pending": return "orange";
      default: return "gray";
    }
  };

  return (
    <div className="all-bookings-container">
      <h1>All Bookings</h1>
      {allBookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <div className="bookings-list">
          {allBookings.map((booking) => (
            <div key={booking.id} className="booking-card">
              <h3>{booking.restaurant_name}</h3>
              <p><strong>User:</strong> {booking.user_name} ({booking.user_email})</p>
              <p><strong>Date:</strong> {booking.date}</p>
              <p><strong>Time:</strong> {booking.time}</p>
              <p><strong>Table:</strong> {booking.table_name}</p>
              <p><strong>Party Size:</strong> {booking.party_size}</p>
              <p>
                <strong>Status:</strong>
                <span style={{ color: getStatusColor(booking.status), fontWeight: "bold" }}>
                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                </span>
              </p>
              <p><strong>Created:</strong> {new Date(booking.created_at).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AllBookings;