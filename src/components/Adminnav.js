import React, { useEffect, useState } from "react";
import { FaBell, FaSignOutAlt, FaBoxOpen, FaEnvelopeOpenText, FaKey, FaHome, FaHotel, FaPlane, FaGlobe, FaBars, FaTimes, FaTachometerAlt, FaPassport } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Adminnav.css";

export const Adminnav = ({ adminName = "Admin" }) => {
  const [todayEnquiries, setTodayEnquiries] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const API = process.env.REACT_APP_APIURL;
  const navigate = useNavigate();

  // Detect screen resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Fetch today's enquiries
  useEffect(() => {
    const fetchTodayEnquiries = async () => {
      try {
        const res = await axios.get(`${API}/api/query`);
        const today = new Date();
        const todayQueries = res.data.filter(q => {
          const queryDate = new Date(q.date);
          return (
            queryDate.getFullYear() === today.getFullYear() &&
            queryDate.getMonth() === today.getMonth() &&
            queryDate.getDate() === today.getDate()
          );
        });
        setTodayEnquiries(todayQueries.length);
      } catch (err) {
        console.error(err);
      }
    };
    fetchTodayEnquiries();
  }, [API]);

  // Navbar main links
  const navbarLinks = [
    { name: "Home", icon: <FaHome />, path: "/admindashboard" },
    { name: "Enquiries", icon: <FaEnvelopeOpenText />, path: "/adminqueries" },
    { name: "Packages", icon: <FaBoxOpen />, path: "/adminpackageupdate" },
    { name: "Hotels", icon: <FaHotel />, path: "/adminhotelsupdate" },
    { name: "Flights", icon: <FaPlane />, path: "/adminflightupdate" },
    { name: "Visa", icon: <FaGlobe />, path: "/adminvisaupdate" },
  ];

  // Sidebar-only links for mobile
  const sidebarLinks = [
    { name: "Add Package", icon: <FaBoxOpen />, path: "/adminpackages" },
    { name: "Add Hotel", icon: <FaHotel />, path: "/adminhotels" },
    { name: "Add Visa", icon: <FaPassport />, path: "/adminvisa" },
    { name: "Add Flight", icon: <FaPlane />, path: "/adminflights" },
  ];

  const combinedLinks = isMobile ? [...navbarLinks, ...sidebarLinks] : navbarLinks;

  return (
    <nav className="anav-container">
      {/* Hamburger for small screens */}
      <button className="anav-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
      </button>

      {/* Links */}
      <div className={`anav-links ${menuOpen ? "open" : ""}`}>
        {combinedLinks.map((link, idx) => (
          <button key={idx} onClick={() => { navigate(link.path); setMenuOpen(false); }} className="anav-link-btn">
            {link.icon} {link.name}
          </button>
        ))}
      </div>

      {/* Right Section */}
      <div className="anav-right">
        <button className="anav-icon-btn" onClick={() => navigate("/adminqueries")}>
          <FaBell color="#ffc107" size={18} />
          {todayEnquiries > 0 && <span className="anav-badge">{todayEnquiries}</span>}
        </button>

        <div className="anav-dropdown anav-profile-dropdown">
          <button className="anav-profile-btn">
            <img src="/images/profile-img.png" alt="avatar" className="anav-profile-img" />
            <div className="anav-profile-info">
              <strong>{adminName}</strong>
              <div className="anav-profile-role">Administrator</div>
            </div>
          </button>
          <ul className="anav-dropdown-menu anav-profile-menu">
            <li onClick={() => navigate("/adminpackageupdate")}>Manage Packages</li>
            <li onClick={() => navigate("/adminqueries")}>View Enquiries</li>
            <li onClick={() => navigate("/adminchangepassword")}>Change Password</li>
            <li className="anav-divider"></li>
            <li className="anav-logout" onClick={() => { localStorage.removeItem("adminToken"); navigate("/adminlogin"); }}>Logout</li>
          </ul>
        </div>
      </div>
    </nav>
  );
};
