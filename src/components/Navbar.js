import React, { useEffect, useState } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);
   const [scrolled, setScrolled] = useState(false);
useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <header>
      <nav className={`main-navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          <a href="/" className="nav-logo">
            <img src="/images/logow.png" alt="Dreamzmiles" />
          </a>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            <Link to="/" onClick={closeMenu}>Home</Link>
            <Link to="/about" onClick={closeMenu}>About</Link>
            <Link to="/destinations" onClick={closeMenu}>Packages</Link>
            {/* <Link to="/hotels" onClick={closeMenu}>Hotels</Link> */}
             <Link to="/flightsearch" onClick={closeMenu}>Flights</Link>
            {/* <Link to="/visa" onClick={closeMenu}>Visa</Link> */}
            <Link to="/contact" onClick={closeMenu}>Contact</Link>
            <Link to="/bookingform" className="navbook-btn" onClick={closeMenu}>Book Now</Link>
          </div>

          <div className="hamburger" onClick={toggleMenu}>
            <div className={menuOpen ? "bar rotate1" : "bar"}></div>
            <div className={menuOpen ? "bar hide" : "bar"}></div>
            <div className={menuOpen ? "bar rotate2" : "bar"}></div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
