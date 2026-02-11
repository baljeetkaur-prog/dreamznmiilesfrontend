import React, { useState, useEffect } from "react";
import "./Queryform.css";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaSuitcase,
  FaUsers,
  FaChild,
  FaMoneyBillWave,
  FaCommentDots,
} from "react-icons/fa";
import axios from "axios";
import Select from 'react-select';
import { toast } from "react-toastify"; 
import "react-toastify/dist/ReactToastify.css";


function Queryform() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    package: "",
    travelFrom: "",
    travelTo: "",
    adults: "",
    children: "",
    budget: "",
    message: "",
  });

  const [packages, setPackages] = useState([]); // 🔹 store available packages
  const API = process.env.REACT_APP_APIURL;
  const [loading, setLoading] = useState(false);

  // 🔹 Fetch packages from backend
  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await axios.get(`${API}/api/admin/packages`);
        setPackages(res.data); // full array of Destination objects
      } catch (err) {
        console.error("Error fetching packages:", err);
      }
    };
    fetchPackages();
  }, [API]);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
// Handle form submit
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    // Send only to backend, which now uses Formspree
    await axios.post(`${API}/api/query`, formData);
    toast.success("Query submitted successfully! We will contact you soon.");
    setFormData({
      name: "", email: "", phone: "", package: "", travelFrom: "", travelTo: "",
      adults: "", children: "", budget: "", message: "",
    });
  } catch (err) {
    console.error("Query submission failed:", err);
    toast.error("Could not submit your query. Please try again later.");
  } finally {
    setLoading(false);
  }
};



  return (
    <section className="query-section">
      <div className="container query-container">
        <h2 className="query-title">
          Send Your Query Now & Find the Best Travel Services for You
        </h2>
        <p className="query-subtext">
          Tell us what you’re looking for, and we’ll get back to you with personalized options.
        </p>

        <form className="query-form" onSubmit={handleSubmit}>
          {/* Row 1: Name, Email */}
          <div className="form-row">
            <div className="input-wrapper">
              <input
                type="text"
                name="name"
                placeholder="Full Name*"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <FaUser className="query-input-icon" />
            </div>
            <div className="input-wrapper">
              <input
                type="email"
                name="email"
                placeholder="Email Address*"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <FaEnvelope className="query-input-icon" />
            </div>
          </div>

          {/* Row 2: Phone, Package */}
          <div className="form-row">
            <div className="input-wrapper">
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number*"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <FaPhone className="query-input-icon" />
            </div>
            <div className="input-wrapper">
<Select
  options={packages.map(pkg => ({
    value: pkg.title,
    label: `${pkg.title} (${pkg.days} Days) - ₹${pkg.price}`
  }))}
  value={
    packages
      .map(pkg => ({
        value: pkg.title,
        label: `${pkg.title} (${pkg.days} Days) - ₹${pkg.price}`
      }))
      .find(option => option.value === formData.package) || null
  }
  onChange={option => setFormData({ ...formData, package: option.value })}
  placeholder="Package Interested In*"
  isSearchable={false}  
  menuPlacement="auto"
  menuPortalTarget={document.body}
  styles={{
    control: (provided, state) => ({
      ...provided,
      backgroundColor: '#f9fafb',
      border: state.isFocused ? '1px solid #153245' : '1px solid #cbd5e1',
      boxShadow: 'none',      // remove glow
      outline: 'none !important', // remove native blue focus ring
      borderRadius: '0px',
      minHeight: '40px',
      fontSize: '1rem',
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused ? '#e0f0ff' : '#fff',
      color: '#333',
      padding: '10px 16px',
      cursor: 'pointer',
    }),
    placeholder: (provided) => ({
      ...provided,
      color: '#999',
    }),
    singleValue: (provided) => ({
      ...provided,
      color: '#000',
    }),
    input: (provided) => ({
      ...provided,
      color: '#000',
    }),
    dropdownIndicator: (provided) => ({
      ...provided,
      color: '#153245',
    }),
  }}
/>




             
            </div>
          </div>

          {/* Row 3: Travel Dates */}
          <div className="form-row">
            <div className="input-wrapper">
              <label style={{ color: "#333" }}>Travel From*</label>
              <input
                type="date"
                name="travelFrom"
                value={formData.travelFrom}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-wrapper">
              <label style={{ color: "#333" }}>Travel To*</label>
              <input
                type="date"
                name="travelTo"
                value={formData.travelTo}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Row 4: Adults, Children, Budget */}
          <div className="form-row">
            <div className="input-wrapper">
              <input
                type="number"
                name="adults"
                placeholder="No. of Adults"
                value={formData.adults}
                onChange={handleChange}
              />
              <FaUsers className="query-input-icon" />
            </div>
            <div className="input-wrapper">
              <input
                type="number"
                name="children"
                placeholder="No. of Children"
                value={formData.children}
                onChange={handleChange}
              />
              <FaChild className="query-input-icon" />
            </div>
            <div className="input-wrapper">
              <input
                type="text"
                name="budget"
                placeholder="Budget Range"
                value={formData.budget}
                onChange={handleChange}
              />
              <FaMoneyBillWave className="query-input-icon" />
            </div>
          </div>

          {/* Row 5: Special Requirements */}
          <div className="input-wrapper textarea-wrapper">
            <textarea
              name="message"
              placeholder="Special Requirements / Message..."
              value={formData.message}
              onChange={handleChange}
            ></textarea>
            <FaCommentDots className="query-input-icon textarea-icon" />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Enquiry"}
          </button>

          <p className="contact-note">
            Or email us directly at{" "}
            <a href="mailto:info@dreamznmiiles.in">info@dreamznmiiles.com</a>
          </p>
        </form>
      </div>
    </section>
  );
}

export default Queryform;
