import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Navigation.css";

function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Load user from localStorage on mount
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const getActiveClass = (view) => location.pathname === `/${view}` ? "active-link" : "";

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/home");
    console.log("Logged out");
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => navigate("/home")}>
          🍽️ ReserVite
        </div>

        <nav className="navbar-links">
          <div
            className={`nav-item ${getActiveClass("home")}`}
            onClick={() => navigate("/home")}
          >
            Home
          </div>
          <div
            className={`nav-item ${getActiveClass("about")}`}
            onClick={() => navigate("/about")}
          >
            About Us
          </div>
          {user && (
            <div
              className={`nav-item ${getActiveClass("profile")}`}
              onClick={() => navigate("/profile")}
            >
              Profile
            </div>
          )}
          {user && (
            <div
              className={`nav-item ${getActiveClass("bookings")}`}
              onClick={() => navigate("/bookings")}
            >
              My Bookings
            </div>
          )}
          {user && user.role === "admin" && (
            <div
              className={`nav-item ${getActiveClass("admin")} admin`}
              onClick={() => navigate("/admin")}
            >
              Admin Panel
            </div>
          )}
        </nav>

        <div className="navbar-auth">
          {user ? (
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="login-btn"
            >
              Login / Register
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navigation;