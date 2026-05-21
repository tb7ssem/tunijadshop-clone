import React from "react";
import logo from "../logo.svg";
import "./Logo.css";

const Logo = () => (
  <img
    src={logo}
    alt="TuniJad Shop Logo"
    className="logo"
    onError={(e) => {
      e.target.onerror = null;
      e.target.src = "https://via.placeholder.com/150?text=Logo";
    }}
  />
);

export default Logo;
