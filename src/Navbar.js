import React from "react";
import myImage from "./images/img1.jpg";
import { Link } from "react-router-dom";
import "./Navbar.css"; 
function Navbar() {
  return (
    <nav className="nav">
      <div className="logo-container">
        <img src={myImage} alt="logo" width="60" />
        <h2 className="logo-text">Miniworld</h2>
      </div>
      <ul className="menu">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Products</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}
export default Navbar;