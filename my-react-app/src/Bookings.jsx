import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import './Bookings.css'

function Bookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBookings = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) {
        navigate("/login");
        return;
      }

      try {
        const response = await fetch(`http://localhost:5000/api/bookings?email=${user.email}`);
        if (!response.ok) {
          throw new Error("Failed to fetch bookings");
        }
        const data = await response.json();
        setBookings(data.bookings || []);
      } catch (err) {
        console.error("Error fetching bookings:", err);
        setError("Failed to load bookings. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [navigate]);

  if (loading) {
    return <div>Loading bookings...</div>;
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
    <div className="bookings-container">
      <h1>My Bookings</h1>
      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <div className="bookings-list">
          {bookings.map((booking) => (
            <div key={booking.id} className="booking-card">
              <h3>{booking.restaurant_name}</h3>
              <p><strong>Date:</strong> {booking.date}</p>
              <p><strong>Time:</strong> {booking.time}</p>
              <p><strong>Party Size:</strong> {booking.party_size}</p>
              <p>
                <strong>Status:</strong>
                <span style={{ color: getStatusColor(booking.status), fontWeight: "bold" }}>
                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                </span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Bookings;