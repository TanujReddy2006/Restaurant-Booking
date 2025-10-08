import React from "react";
import "./AboutUs.css";
import r1 from './res1.webp'
import pro1 from './pro1.webp'
import pro2 from './pro2.webp'
import pro3 from './pro3.webp'
function AboutUs() {
  return (
    <div className="about-us-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1>About ReserVite</h1>
          <p>
            Welcome to ReserVite, your ultimate companion for hassle-free restaurant table bookings. 
            We believe that great dining experiences start with effortless reservations—leaving you 
            more time to savor every moment.
          </p>
        </div>
        <div className="hero-image">
          <img 
            src={r1}
            alt="Elegant dining table setup" 
          />
        </div>
      </section>

      <section className="mission-section">
        <h2>Our Mission</h2>
        <p>
          At ReserVite, we're passionate about connecting food lovers with the perfect table at their 
          favorite spots. Founded in 2023 by a team of tech enthusiasts and culinary aficionados, 
          we've built a platform that's intuitive, reliable, and always evolving to meet your needs.
        </p>
        <div className="mission-features">
          <div className="feature">
            <h3>Seamless Booking</h3>
            <p>Book in seconds with real-time availability.</p>
          </div>
          <div className="feature">
            <h3>Personalized Recommendations</h3>
            <p>Discover restaurants tailored to your tastes.</p>
          </div>
          <div className="feature">
            <h3>Secure & Reliable</h3>
            <p>Your reservations are backed by top-notch security.</p>
          </div>
        </div>
      </section>

      <section className="team-section">
        <h2>Meet the Team</h2>
        <div className="team-grid">
          <div className="team-member">
            <img 
              src={pro1}
              alt="Alex, CEO" 
            />
            <h3>Alex Johnson</h3>
            <p>CEO & Founder</p>
          </div>
          <div className="team-member">
            <img 
              src={pro2}
              alt="Sarah, CTO" 
            />
            <h3>Sarah Lee</h3>
            <p>CTO</p>
          </div>
          <div className="team-member">
            <img 
              src={pro3}
              alt="Mike, Designer" 
            />
            <h3>Mike Chen</h3>
            <p>Lead Designer</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Dine?</h2>
        <p>Join thousands of satisfied diners and book your table today!</p>
        <button className="cta-button">Book Now</button>
      </section>
    </div>
  );
}

export default AboutUs;