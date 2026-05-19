import { useState } from "react";
import { FaTruck, FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";

export default function Navbar({ onNavTrack }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleTrackClick = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavTrack();
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <a href="#home" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          <FaTruck size={22} color="#1a56db" />
          <span>Globe Line Express</span>
        </a>

        <button
          className="navbar-hamburger"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <FaTimes size={20} color="#1a56db" /> : <FaBars size={20} color="#1a56db" />}
        </button>

        <ul className={`navbar-links${menuOpen ? " open" : ""}`}>
          <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
          <li><a href="#track" onClick={handleTrackClick}>Track</a></li>
          <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
          <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}
