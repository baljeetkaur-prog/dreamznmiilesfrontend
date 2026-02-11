import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaTachometerAlt, FaBoxOpen, FaEnvelope, FaHotel, FaPassport, 
  FaAngleDown, FaAngleRight, FaPlane, FaSignOutAlt, FaBars, 
  FaHiking,   // 👈 added for Activities
  FaEnvelopeOpenText
} from "react-icons/fa";
import "./Adminsidebar.css";

export default function Adminsidebar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = (menu) => setOpenMenu(openMenu === menu ? null : menu);
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/adminlogin");
  };

  return (
    <>
      <aside className={`asidbar-container ${sidebarOpen ? 'open' : ''}`}>
        <div className="asidbar-header">
          <img src="/images/logow.png" alt="Logo" className="asidbar-logo" />
        </div>

        <nav className="asidbar-nav">
          {/* Dashboard */}
          <Link to="/admindashboard" className="asidbar-link">
            <FaTachometerAlt className="asidbar-icon" /> Dashboard
            <FaAngleRight className="asidbar-menu-arrow" />
          </Link>

          {/* Packages */}
          <div className="asidbar-link asidbar-menu" onClick={() => toggleMenu("packages")}>
            <FaBoxOpen className="asidbar-icon" /> Packages
            {openMenu === "packages" ? <FaAngleDown className="asidbar-menu-arrow" /> : <FaAngleRight className="asidbar-menu-arrow" />}
          </div>
          {openMenu === "packages" && (
            <div className="asidbar-submenu">
              <Link to="/adminpackages" className="asidbar-sublink">Add Package</Link>
              <Link to="/adminpackageupdate" className="asidbar-sublink">Manage Package</Link>
            </div>
          )}

          {/* Hotels */}
          <div className="asidbar-link asidbar-menu" onClick={() => toggleMenu("hotels")}>
            <FaHotel className="asidbar-icon" /> Hotels
            {openMenu === "hotels" ? <FaAngleDown className="asidbar-menu-arrow" /> : <FaAngleRight className="asidbar-menu-arrow" />}
          </div>
          {openMenu === "hotels" && (
            <div className="asidbar-submenu">
              <Link to="/adminhotels" className="asidbar-sublink">Add Hotel</Link>
              <Link to="/adminhotelsupdate" className="asidbar-sublink">Manage Hotel</Link>
            </div>
          )}

          {/* Activities 👇 New Section */}
          <div className="asidbar-link asidbar-menu" onClick={() => toggleMenu("activities")}>
            <FaHiking className="asidbar-icon" /> Activities
            {openMenu === "activities" ? <FaAngleDown className="asidbar-menu-arrow" /> : <FaAngleRight className="asidbar-menu-arrow" />}
          </div>
          {openMenu === "activities" && (
            <div className="asidbar-submenu">
              <Link to="/adminactivities" className="asidbar-sublink">Add Activity</Link>
              <Link to="/adminactivitiesupdate" className="asidbar-sublink">Manage Activity</Link>
            </div>
          )}

          {/* Visas */}
          <div className="asidbar-link asidbar-menu" onClick={() => toggleMenu("visa")}>
            <FaPassport className="asidbar-icon" /> Visas
            {openMenu === "visa" ? <FaAngleDown className="asidbar-menu-arrow" /> : <FaAngleRight className="asidbar-menu-arrow" />}
          </div>
          {openMenu === "visa" && (
            <div className="asidbar-submenu">
              <Link to="/adminvisa" className="asidbar-sublink">Add Visa</Link>
              <Link to="/adminvisaupdate" className="asidbar-sublink">Manage Visa</Link>
            </div>
          )}
<Link to="/adminvisadocuments" className="asidbar-link">
  <FaPassport className="asidbar-icon" /> Visa Documents
  <FaAngleRight className="asidbar-menu-arrow" />
</Link>


          {/* Flights */}
          <div className="asidbar-link asidbar-menu" onClick={() => toggleMenu("flights")}>
            <FaPlane className="asidbar-icon" /> Flights
            {openMenu === "flights" ? <FaAngleDown className="asidbar-menu-arrow" /> : <FaAngleRight className="asidbar-menu-arrow" />}
          </div>
          {openMenu === "flights" && (
            <div className="asidbar-submenu">
              <Link to="/adminflights" className="asidbar-sublink">Add Flight</Link>
              <Link to="/adminflightupdate" className="asidbar-sublink">Manage Flight</Link>
            </div>
          )}

          {/* Enquiries */}
          <Link to="/adminqueries" className="asidbar-link">
            <FaEnvelope className="asidbar-icon" /> Enquiries
            <FaAngleRight className="asidbar-menu-arrow" />
          </Link>
          <Link to="/admincontactqueries" className="asidbar-link">
  <FaEnvelopeOpenText className="asidbar-icon" /> Contact Queries
  <FaAngleRight className="asidbar-menu-arrow" />
</Link>

          {/* Logout */}
          <div className="asidbar-link" onClick={handleLogout}>
            <FaSignOutAlt className="asidbar-icon" /> Logout
            <FaAngleRight className="asidbar-menu-arrow" />
          </div>
        </nav>
      </aside>
    </>
  );
}
