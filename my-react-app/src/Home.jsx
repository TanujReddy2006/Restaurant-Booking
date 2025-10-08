import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import res1 from './res1.webp'
import res2 from './res2.webp'
import res3 from './res3.webp'
import res4 from './res4.webp'
function Home() {
  const navigate = useNavigate();

  const handleRestaurantClick = (restaurantName) => {
    navigate(`/restaurant/${restaurantName.toLowerCase().replace(/\s+/g, '-')}`);
  };

  const featuredRestaurants = [
    {
      name: "La Bella Italia",
      image: res1
    },
    {
      name: "Spice Haven",
      image: res2
    },
    {
      name: "Ocean Breeze Seafood",
      image: res3
    },
    {
      name: "Green Leaf Vegan",
      image: res4
    }
  ];

  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to ReserVite</h1>
          <p className="hero-subtitle">
            Discover the best restaurants and secure your table effortlessly. 
            Your perfect dining experience starts here.
          </p>
          <button className="book-table-btn">Book a Table</button>
        </div>
      </section>

      <section className="details-section">
        <h2>Why Choose ReserVite?</h2>
        <div className="details-grid">
          <div className="detail-card">
            <h3>Easy Booking</h3>
            <p>Reserve your spot in just a few clicks with real-time availability.</p>
          </div>
          <div className="detail-card">
            <h3>Wide Selection</h3>
            <p>Explore thousands of top-rated restaurants across your city.</p>
          </div>
          <div className="detail-card">
            <h3>Secure & Fast</h3>
            <p>Enjoy peace of mind with encrypted bookings and instant confirmations.</p>
          </div>
        </div>
      </section>

      <section className="restaurants-section">
        <h2>Featured Restaurants</h2>
        <div className="restaurants-grid">
          {featuredRestaurants.map((restaurant) => (
            <div
              key={restaurant.name}
              className="restaurant-card"
              onClick={() => handleRestaurantClick(restaurant.name)}
            >
              <img src={restaurant.image} alt={restaurant.name} />
              <h3>{restaurant.name}</h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;