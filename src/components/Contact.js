import React, { useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import './Contact.css';
import { FaUser, FaEnvelope, FaPhone, FaCommentDots, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Helmet } from 'react-helmet';

const RECAPTCHA_SITE_KEY = "6Le8Q7QrAAAAAEs51oYG0OEoHUgkaBVbLX74KJx4";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [recaptchaValue, setRecaptchaValue] = useState(null);
  const [loading, setLoading] = useState(false);

  const API = process.env.REACT_APP_APIURL;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!recaptchaValue) {
    toast.warning("Please verify that you are not a robot.");
    return;
  }

  setLoading(true);

  try {
    await axios.post(`${API}/api/contact`, { ...formData, "g-recaptcha-response": recaptchaValue });
    toast.success("Thank you for contacting us!");
    setFormData({ name: "", email: "", phone: "", message: "" });
    setRecaptchaValue(null);
  } catch (err) {
    console.error("Form submission failed:", err);
    toast.error("Could not submit your message. Please try again later.");
  } finally {
    setLoading(false);
  }
};


  return (
    <>
     <Helmet>
        <title>Contact Us for Travel Assistance | Dreamznmiiles</title>
        <meta
          name="description"
          content="Contact Dreamz N Miiles for personalized travel assistance, queries about Dubai tour packages, flight bookings, and customized travel plans. Our experts are here to help."
        />
        <meta
          name="keywords"
          content="Dreamz N Miiles, contact us, travel assistance, Dubai tour packages, flight booking support, travel queries, personalized travel planning, tour operator contact"
        />
      </Helmet>
    <section className="contact-section">
      <div className="contact-container">
        <div className="contact-left">
          <img src="/images/dubaiframeclean.webp" alt="Travel" />
        </div>

        <div className="contact-right">
          <h2>Send Your Query to Dreamz N Miiles</h2>
          <p>Share your travel plans, questions, or requests, and our team will provide personalized assistance.</p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contactinput-group">
              <FaUser className="query-input-icon" />
              <input type="text" name="name" placeholder="Full Name*" value={formData.name} onChange={handleChange} required />
            </div>

            <div className="contactinput-group">
              <FaEnvelope className="query-input-icon" />
              <input type="email" name="email" placeholder="Email*" value={formData.email} onChange={handleChange} required />
            </div>

            <div className="contactinput-group">
              <FaPhone className="query-input-icon" />
              <input type="tel" name="phone" placeholder="Phone*" value={formData.phone} onChange={handleChange} required />
            </div>

       <div className="contactinput-group textarea-group">
  <FaCommentDots className="textarea-right-icon" />
  <textarea name="message" placeholder="Message*" value={formData.message} onChange={handleChange} required />
</div>


            <div className="recaptcha-wrapper">
              <ReCAPTCHA sitekey={RECAPTCHA_SITE_KEY} onChange={(value) => setRecaptchaValue(value)} />
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Sending..." : "Submit"}
            </button>
          </form>
        </div>
      </div>
<div className="contact-direct-premium">
  <h3>Or Contact Us Directly</h3>
  <div className="contact-flow">
    <div className="contact-flow-item">
      <FaMapMarkerAlt className="flow-icon" />
      <span>Divine city, Jhande Road, Near Aurobindo College, Ferozepur Road Ludhiana</span>
    </div>
    <div className="divider-line"></div>
    <div className="contact-flow-item">
      <FaEnvelope className="flow-icon" />
      <span>info@dreamznmiiles.com</span>
    </div>
    <div className="divider-line"></div>
    <div className="contact-flow-item">
      <FaPhoneAlt className="flow-icon" />
      <span>+91-98777 97980</span>
    </div>
  </div>
</div>


    </section>
    </>
  );
};

export default Contact;
