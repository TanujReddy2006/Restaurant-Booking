import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Login from "./Login";
import Register from "./Regester";
import Navigation from "./Navigation";
import AboutUs from "./AboutUs";
import Home from "./Home";
import Restaurant from "./Restaurant";
import Profile from "./Profile";
import Bookings from "./Bookings";
import AddRestaurant from "./AddRestaurant";
import AllBookings from "./AllBookings";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<><Navigation/><Home/></>} />
        <Route path="/about" element={<><Navigation/><AboutUs/></>} />
        <Route path="/restaurant/:name" element={<><Navigation/><Restaurant/></>} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/bookings" element={<><Navigation/><Bookings/></>} />
        <Route path="/add-restaurant" element={<><Navigation/><AddRestaurant/></>} />
        <Route path="/all-bookings" element={<><Navigation/><AllBookings/></>} />

      </Routes>
    </Router>
  );
}

export default App;
