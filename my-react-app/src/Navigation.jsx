import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Navigation.css";

function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');

  useEffect(() => {
    // Load user from localStorage on mount and whenever storage changes
    const handleStorageChange = () => {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        setUser(null);
      }
    };

    handleStorageChange(); // Initial load

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const getActiveClass = (view) => location.pathname === `/${view}` ? "active-link" : "";

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/home");
    console.log("Logged out");
  };

  const handleAdminLogin = () => {
    if (adminPassword === 'admin123') { // Hardcoded admin password for demo purposes
      const adminUser = { 
        id: 0, 
        name: 'Admin', 
        email: 'admin@reservite.com', 
        role: 'admin' 
      };
      localStorage.setItem('user', JSON.stringify(adminUser));
      setUser(adminUser);
      setShowAdminModal(false);
      setAdminPassword('');
      navigate("/admin"); // Navigate to admin panel after successful login
      console.log("Admin logged in");
    } else {
      alert('Invalid admin password');
    }
  };

  const closeModal = () => {
    setShowAdminModal(false);
    setAdminPassword('');
  };

  const isAdmin = user && user.role === 'admin';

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
          {!isAdmin && user && (
            <div
              className={`nav-item ${getActiveClass("profile")}`}
              onClick={() => navigate("/profile")}
            >
              Profile
            </div>
          )}
          {!isAdmin && user && (
            <div
              className={`nav-item ${getActiveClass("bookings")}`}
              onClick={() => navigate("/bookings")}
            >
              My Bookings
            </div>
          )}
          {isAdmin && (
            <div
              className={`nav-item ${getActiveClass("all-bookings")}`}
              onClick={() => navigate("/all-bookings")}
            >
              All Bookings
            </div>
          )}
          {isAdmin && (
            <div
              className={`nav-item ${getActiveClass("add-restaurant")}`}
              onClick={() => navigate("/add-restaurant")}
            >
              Add Restaurant
            </div>
          )}
          {isAdmin && (
            <div
              className={`nav-item ${getActiveClass("admin")} admin`}
              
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
            <>
              <button
                onClick={() => navigate("/login")}
                className="login-btn"
              >
                Login / Register
              </button>
              <button
                onClick={() => setShowAdminModal(true)}
                className="admin-login-btn"
              >
                Admin
              </button>
            </>
          )}
        </div>
      </div>

      {/* Admin Login Modal */}
      {showAdminModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Admin Login</h3>
            <input
              type="password"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              placeholder="Enter admin password"
              className="admin-password-input"
            />
            <div className="modal-buttons">
              <button onClick={handleAdminLogin} className="admin-submit-btn">
                Login
              </button>
              <button onClick={closeModal} className="admin-cancel-btn">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navigation;