import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Restaurant.css";
import res1 from './res1.webp';
import res2 from './res2.webp';
import res3 from './res3.webp';
import res4 from './res4.webp';

function Restaurant() {
  const { name } = useParams();
  const navigate = useNavigate();
  const [selectedPartySize, setSelectedPartySize] = useState(2);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [bookingStatus, setBookingStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  const formattedDate = formatDate(selectedDate);

  const restaurantData = {
    "la-bella-italia": {
      displayName: "La Bella Italia",
      image: res1,
      description: "Authentic Italian cuisine in a cozy atmosphere. Savor handmade pasta and wood-fired pizzas.",
      email: "vakadatanujreddy2006@gmail.com"
    },
    "spice-haven": {
      displayName: "Spice Haven",
      image: res2,
      description: "Exotic Indian flavors with a modern twist. From spicy curries to aromatic biryanis.",
      email: "vakadatanujreddy2006@gmail.com"
    },
    "ocean-breeze": {
      displayName: "Ocean Breeze Seafood",
      image: res3,
      description: "Fresh seafood straight from the ocean. Enjoy grilled fish, oysters, and more by the sea.",
      email: "vakadatanujreddy2006@gmail.com"
    },
    "green-leaf": {
      displayName: "Green Leaf Vegan",
      image: res4,
      description: "Wholesome vegan delights. Plant-based burgers, salads, and desserts that taste amazing.",
      email: "vakadatanujreddy.23.cse@anits.edu.in"
    }
  };

  const restaurant = restaurantData[name] || {
    displayName: name.replace(/-/g, ' ').toUpperCase(),
    image: "https://via.placeholder.com/800x400?text=Restaurant",
    description: "A great place to dine!",
    email: "default@restaurant.com"
  };

  const availableTables = {
    1: [{ time: "18:00", table: "T1" }, { time: "19:00", table: "T2" }, { time: "20:00", table: "T3" }, { time: "21:00", table: "T4" }],
    2: [{ time: "18:00", table: "T5" }, { time: "19:00", table: "T6" }, { time: "21:00", table: "T7" }],
    3: [{ time: "18:00", table: "T8" }, { time: "20:00", table: "T9" }],
    4: [{ time: "19:00", table: "T10" }, { time: "20:00", table: "T11" }, { time: "21:00", table: "T12" }],
    5: [{ time: "18:00", table: "T13" }, { time: "19:00", table: "T14" }],
    6: [{ time: "20:00", table: "T15" }],
    7: [{ time: "18:00", table: "T16" }, { time: "21:00", table: "T17" }],
    8: [{ time: "19:00", table: "T18" }]
  };

  const handleBookTable = async (time, table) => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      alert('Please login to book a table.');
      navigate('/login');
      return;
    }

    setLoading(true);
    setBookingStatus('');

    const user = JSON.parse(storedUser);
    const bookingData = {
      restaurantName: restaurant.displayName,
      restaurantEmail: restaurant.email,
      userName: user.name,
      userEmail: user.email,
      date: selectedDate, // send YYYY-MM-DD format
      time,
      table,
      partySize: selectedPartySize
    };

    try {
      const response = await fetch('http://localhost:5000/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
      });

      if (response.ok) {
        const data = await response.json();
        setBookingStatus('✅ Booking request sent! Check your email for confirmation.');
        setTimeout(() => navigate("/home"), 3000);
      } else {
        const text = await response.text(); // Handle non-JSON response
        console.error('Booking failed:', text);
        setBookingStatus('❌ Booking failed. See console for details.');
      }
    } catch (error) {
      console.error('Booking error:', error);
      setBookingStatus('❌ Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="restaurant-container">
      <button className="back-btn" onClick={() => navigate("/home")}>← Back to Home</button>
      
      <section className="restaurant-hero">
        <img src={restaurant.image} alt={restaurant.displayName} />
        <div className="restaurant-info">
          <h1>{restaurant.displayName}</h1>
          <p>{restaurant.description}</p>
        </div>
      </section>

      <section className="booking-section">
        <h2>Book a Table</h2>
        <div className="date-selector">
          <label>Select Date:</label>
          <input 
            type="date" 
            value={selectedDate} 
            onChange={(e) => setSelectedDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
          />
        </div>

        <p>Select your party size (1-8 persons):</p>
        <div className="party-size-selector">
          {[1,2,3,4,5,6,7,8].map(size => (
            <button
              key={size}
              className={`party-btn ${selectedPartySize === size ? 'active' : ''}`}
              onClick={() => setSelectedPartySize(size)}
            >
              {size}
            </button>
          ))}
        </div>

        <div className="available-tables">
          <h3>Available Slots for {selectedPartySize} Person{selectedPartySize > 1 ? 's' : ''} ({formattedDate})</h3>
          {availableTables[selectedPartySize]?.length > 0 ? (
            <div className="tables-grid">
              {availableTables[selectedPartySize].map(slot => (
                <div key={`${slot.time}-${slot.table}`} className="table-slot">
                  <h4>{slot.time}</h4>
                  <p>Table {slot.table}</p>
                  <button 
                    onClick={() => handleBookTable(slot.time, slot.table)} 
                    className="book-slot-btn"
                    disabled={loading}
                  >
                    {loading ? "Booking..." : "Book Now"}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p>No tables available for {selectedPartySize} persons on {formattedDate}. Try another size or date!</p>
          )}
          {bookingStatus && <p className="booking-status">{bookingStatus}</p>}
        </div>
      </section>
    </div>
  );
}

export default Restaurant;
