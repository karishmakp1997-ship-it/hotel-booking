import React, { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState('dark');

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">Lux<span>Stay</span></div>
        <ul className={`nav-menu ${open ? 'active' : ''}`}>
          <li><a href="#home">Home</a></li>
          <li><a href="#rooms">Rooms</a></li>
          <li><a href="#booking">Book Now</a></li>
          <li><a href="#features">Amenities</a></li>
        </ul>
        <div className="nav-right">
          <button className="theme-btn" onClick={() => document.body.setAttribute('data-theme', theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button className="menu-btn" onClick={() => setOpen(!open)}>
            ☰
          </button>
        </div>
      </div>
    </nav>
  );
}
