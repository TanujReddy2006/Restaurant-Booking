import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Login from "./Login";
import Register from "./Regester";
import Navigation from "./Navigation";
import AboutUs from "./AboutUs";
import Home from "./Home";
import Restaurant from "./Restaurant";
import Profile from "./Profile";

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
      </Routes>
    </Router>
  );
}

export default App;
