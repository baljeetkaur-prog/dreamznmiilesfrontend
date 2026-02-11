import React, { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import {
  FaStar,
  FaChevronLeft,
  FaChevronRight,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaUsers,
  FaChild,
  FaCommentDots
} from "react-icons/fa";
import "./Hoteldetail.css"; // Reuse hotel CSS for exact styling
import Queryform from "./Queryform";

const Activitydetail = () => {
  const { id } = useParams();
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    adults: "",
    children: "",
    message: ""
  });
  const [formStatus, setFormStatus] = useState(null);
  const [showMoreHighlights, setShowMoreHighlights] = useState(false);
  const limit = 5;

  const overviewRef = useRef(null);
  const highlightsRef = useRef(null);
  const scheduleRef = useRef(null);
  const [activeTab, setActiveTab] = useState("overview");

  const API = process.env.REACT_APP_APIURL;

  useEffect(() => {
    const fetchActivity = async () => {
      try {
        const res = await axios.get(`${API}/api/admin/activities/${id}`);
        setActivity(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch activity.");
      } finally {
        setLoading(false);
      }
    };
    fetchActivity();
  }, [id]);

  if (loading) return <p>Loading activity details...</p>;
  if (error) return <p>{error}</p>;
  if (!activity) return <p>Activity not found</p>;

  const images = activity.images?.length ? activity.images : ["/images/placeholder.jpg"];

  const prevImage = () =>
    setCurrentImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const nextImage = () =>
    setCurrentImgIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((fd) => ({ ...fd, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("Thank you for your query! We will get back to you soon.");
    setFormData({ name: "", email: "", phone: "", adults: "", children: "", message: "" });
  };

  const scrollToSection = (ref) => {
    const headerOffset = 100;
    const elementPosition = ref.current.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
  };

  return (
    <>
    <div className="hotel-detail-page full-width">
      <main className="hotel-detail-main">
        {/* BREADCRUMB */}
        <nav aria-label="breadcrumb" className="dd-breadcrumb">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/activities">Activities</Link></li>
            <li aria-current="page">{activity.title}</li>
          </ol>
        </nav>

        {/* TITLE */}
        <h2 className="dd-destination-name">{activity.title}</h2>

        {/* PRICE + TYPE */}
        <div className="dd-seller-price-bar">
          <div className="seller-info">
            <p className="dd-seller-price">Seller: Dreamznmiiles</p>
            <small className="seller-note">
              You can now directly communicate with the Seller of this activity.
            </small>
          </div>
          <div className="price-days-buttons">
            <div className="price-days">
              <span className="price">{activity.price}</span>
            </div>
            <div className="buttons">
              <Link to="/contact"><button className="btn contact">Contact Us</button></Link>
              <Link to="/bookingform"><button className="btn enquire">Enquire Now</button></Link>
            </div>
          </div>
        </div>

        {/* IMAGE + THUMBNAILS */}
        <div className="hotel-gallery">
          <div className="main-image-wrapper">
            <img
              src={images[currentImgIndex]}
              alt={`${activity.title} image ${currentImgIndex + 1}`}
              className="hotel-main-image"
            />
            {images.length > 1 && (
              <>
                <button className="dd-carousel-btn dd-carousel-btn-left" onClick={prevImage}>‹</button>
                <button className="dd-carousel-btn dd-carousel-btn-right" onClick={nextImage}>›</button>
              </>
            )}
          </div>
          <div className="dd-carousel-info">
            Image {currentImgIndex + 1} of {images.length} &nbsp;|&nbsp; {activity.title}
          </div>
          <div className="dd-carousel-thumbnails">
            {images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                className={`dd-carousel-thumb ${idx === currentImgIndex ? "active" : ""}`}
                onClick={() => setCurrentImgIndex(idx)}
                draggable={false}
              />
            ))}
          </div>
        </div>

        {/* SCROLL TABS */}
        <div className="dd-tabs">
          {[
            { id: "overview", label: "Overview", ref: overviewRef },
            { id: "highlights", label: "Highlights", ref: highlightsRef },
            { id: "schedule", label: "Schedule", ref: scheduleRef }
          ].map(({ id, label, ref }) => (
            <button
              key={id}
              className={`dd-tab-btn ${activeTab === id ? "active" : ""}`}
              onClick={() => {
                setActiveTab(id);
                scrollToSection(ref);
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* SECTIONS */}
        <div className="hotel-section" ref={overviewRef}>
          <h2 className="hotelhead">Overview</h2>
          <p className="hotelp">{activity.description || "No description available."}</p>
        </div>

        <div className="dd-incl-excl-container">
          {/* Highlights */}
          <section ref={highlightsRef} className="dd-tab-section dd-highlights">
            <h2 className="hotelhead">Highlights</h2>
            {activity.highlights?.length > 0 ? (
              <>
                <ul className="dd-list dd-highlights-list">
                  {(showMoreHighlights ? activity.highlights : activity.highlights.slice(0, limit))
                    .map((h, idx) => (
                      <li key={idx}><span className="dd-icon"></span> {h}</li>
                  ))}
                </ul>
                {activity.highlights.length > limit && (
                  <button className="toggle-btn" onClick={() => setShowMoreHighlights(!showMoreHighlights)}>
                    {showMoreHighlights ? "- Less" : `+ More (${activity.highlights.length - limit})`}
                  </button>
                )}
              </>
            ) : <p>No highlights listed.</p>}
          </section>

          {/* Schedule */}
          <section ref={scheduleRef} className="dd-tab-section dd-schedule">
            <h2 className="hotelhead">Schedule</h2>
            {activity.schedules?.length > 0 ? (
              <ul className="dd-list dd-highlights-list">
                {activity.schedules.map((s, idx) => <li key={idx}>{s}</li>)}
              </ul>
            ) : <p>No schedules listed.</p>}
          </section>
        </div><br/>

        {/* ENQUIRY FORM */}
        {/* <div className="hotel-enquiry-form-wrapper">
          <div className="hotel-enquiry-form">
            <h2 className="query-title">
              Send Your Query Now & Find the Best Travel Services for You
            </h2>
            <p className="query-subtext">
              Tell us what you’re looking for, and we’ll get back to you with personalized options.
            </p>

            {formStatus && <p className="form-status">{formStatus}</p>}

            <form className="query-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="input-wrapper">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name*"
                    value={formData.name}
                    onChange={handleInputChange}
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
                    onChange={handleInputChange}
                    required
                  />
                  <FaEnvelope className="query-input-icon" />
                </div>
              </div>

              <div className="form-row">
                <div className="input-wrapper">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number*"
                    value={formData.phone || ""}
                    onChange={handleInputChange}
                    required
                  />
                  <FaPhone className="query-input-icon" />
                </div>
                <div className="input-wrapper">
                  <input
                    type="number"
                    name="adults"
                    placeholder="No. of Adults"
                    value={formData.adults || ""}
                    onChange={handleInputChange}
                  />
                  <FaUsers className="query-input-icon" />
                </div>
                <div className="input-wrapper">
                  <input
                    type="number"
                    name="children"
                    placeholder="No. of Children"
                    value={formData.children || ""}
                    onChange={handleInputChange}
                  />
                  <FaChild className="query-input-icon" />
                </div>
              </div>

              <div className="input-wrapper textarea-wrapper">
                <textarea
                  name="message"
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleInputChange}
                ></textarea>
                <FaCommentDots className="query-input-icon textarea-icon" />
              </div>

              <button type="submit" className="btn submit-btn">
                {formStatus ? "Sent" : "Send Enquiry"}
              </button>

              <p className="contact-note">
                Or email us directly at <a href="mailto:info@dreamznmiiles.in">info@dreamznmiiles.in</a>
              </p>
            </form>
          </div>
        </div> */}

      </main>
    </div>
    <Queryform/>
    </>
  );
};

export default Activitydetail;
