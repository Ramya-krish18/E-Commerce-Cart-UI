import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import Products from "./Products.js"; 
import About from "./About.js";
import Contact1 from "./Contact1.js";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />         {/* Image */}
        <Route path="/products" element={<Products />} /> {/* Products */}
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact1 />} />
      </Routes>
    </Router>
  );
}

export default App;