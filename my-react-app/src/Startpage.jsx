import React, { useState } from "react";
import Navigation from "./Navigation";
import AboutPage from "./AboutPage";
import ProfilePage from "./ProfilePage";

function Startpage() {
  const [user, setUser] = useState(null); // initially no user
  const [currentView, setView] = useState("home");

  // Fake login (replace with real login API later)
  const handleLogin = () => {
    const fakeUser = {
      name: "Tanuj Reddy",
      role: "user", // change to "admin" to see admin panel
    };
    setUser(fakeUser);
    setView("home");
  };

  const handleLogout = () => {
    setUser(null);
    setView("home");
  };

  const renderView = () => {
    switch (currentView) {
      case "about":
        return <AboutPage />;
      case "profile":
        return user ? (
          <ProfilePage user={user} />
        ) : (
          <p style={{ textAlign: "center", marginTop: "2rem" }}>
            Please login to view your profile.
          </p>
        );
      default:
        return (
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <h2>Welcome to 🍽️ ReserVite</h2>
            {!user && (
              <button
                onClick={handleLogin}
                style={{
                  padding: "10px 18px",
                  backgroundColor: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  marginTop: "1rem",
                  cursor: "pointer",
                }}
              >
                Simulate Login
              </button>
            )}
          </div>
        );
    }
  };

  return (
    <div>
      <Navigation
        user={user}
        handleLogout={handleLogout}
        currentView={currentView}
        setView={setView}
      />
      <main>{renderView()}</main>
    </div>
  );
}

export default Startpage;
