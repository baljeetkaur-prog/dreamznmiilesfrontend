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
import "./Hoteldetail.css";
import Queryform from "./Queryform";

const Hoteldetail = () => {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [showMoreAmenities, setShowMoreAmenities] = useState(false);
const [showMoreHighlights, setShowMoreHighlights] = useState(false);
const limit = 5;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [formStatus, setFormStatus] = useState(null);

  const overviewRef = useRef(null);
  const amenitiesRef = useRef(null);
  const highlightsRef = useRef(null);
  const roomtypesRef = useRef(null);
  const [activeTab, setActiveTab] = useState("overview");

  const API = process.env.REACT_APP_APIURL;

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const res = await axios.get(`${API}/api/admin/hotels/${id}`);
        setHotel(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch hotel.");
      } finally {
        setLoading(false);
      }
    };
    fetchHotel();
  }, [id]);

if (loading) {
  return (
    <div className="dd-loader-wrapper">
      <div className="dd-loader-spinner"></div>
      <p>Loading hotel details...</p>
    </div>
  );
}
  if (error) return <p>{error}</p>;
  if (!hotel) return <p>Hotel not found</p>;

  const images =
    hotel.images && hotel.images.length ? hotel.images : [hotel.image];

  const prevImage = () =>
    setCurrentImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const nextImage = () =>
    setCurrentImgIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((fd) => ({ ...fd, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("Thank you for your query! We will get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  const scrollToSection = (ref) => {
    const headerOffset = 100;
    const elementPosition = ref.current.getBoundingClientRect().top;
    const offsetPosition =
      elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  };

  return (
    <>
    <div className="hotel-detail-page full-width">
      <main className="hotel-detail-main">
        {/* BREADCRUMB */}
        <nav aria-label="breadcrumb" className="dd-breadcrumb">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/destinations">Destinations</Link></li>
            <li aria-current="page">{hotel.title}</li>
          </ol>
        </nav>

        {/* HOTEL TITLE */}
        <h2 className="dd-destination-name">{hotel.title}</h2>

        {/* SELLER + PRICE BAR */}
        <div className="dd-seller-price-bar">
          <div className="seller-info">
            <p className="dd-seller-price">Seller: Dreamznmiiles</p>
            <small className="seller-note">
              You can now directly communicate with the Seller of this package.
            </small>
          </div>
          <div className="price-days-buttons">
            <div className="price-days">
              <span className="price">{hotel.price}</span>
            </div>
            <div className="buttons">
              <Link to="/contact"><button className="btn contact">Contact Us</button></Link>
              <Link to="/bookingform"><button className="btn enquire">Enquire Now</button></Link>
            </div>
          </div>
        </div>

        {/* IMAGE + THUMBNAILS */}
      {/* IMAGE + THUMBNAILS */}
<div className="hotel-gallery">
  <div className="main-image-wrapper">
    <img
      src={images[currentImgIndex]}
      alt={`${hotel.title} image ${currentImgIndex + 1}`}
      className="hotel-main-image"
    />

    {images.length > 1 && (
      <>
        <button
          className="dd-carousel-btn dd-carousel-btn-left"
          onClick={prevImage}
        >
          ‹
        </button>
        <button
          className="dd-carousel-btn dd-carousel-btn-right"
          onClick={nextImage}
        >
          ›
        </button>
      </>
    )}
  </div>

  {/* INFO BAR (Image count + Title) */}
  <div className="dd-carousel-info">
    Image {currentImgIndex + 1} of {images.length} &nbsp;|&nbsp; {hotel.title}
  </div>

  {/* THUMBNAILS */}
  <div className="dd-carousel-thumbnails">
    {images.map((img, idx) => (
      <img
        key={idx}
        src={img}
        alt={`Thumbnail ${idx + 1}`}
        className={`dd-carousel-thumb ${
          idx === currentImgIndex ? "active" : ""
        }`}
        onClick={() => setCurrentImgIndex(idx)}
        draggable={false}
      />
    ))}
  </div>
</div>


        {/* HOTEL HEADER INFO */}
        <div className="hotel-header-info">
          <h2 className="hotel-title">{hotel.title}</h2>
          <div className="hotel-meta">
            <span className="hotel-location">{hotel.location}</span>
            <span className="hotel-rating">
              {Array(5).fill(0).map((_, i) => (
                <FaStar
                  key={i}
                  className={i < hotel.reviews ? "star-filled" : "star-empty"}
                />
              ))}
              ({hotel.reviews} reviews)
            </span>
            <span className="hotel-price">{hotel.price}</span>
          </div>
        </div>

        {/* SCROLL TABS */}
       {/* SCROLL TABS */}
<div className="dd-tabs">
  {[
    { id: "overview", label: "Overview", ref: overviewRef },
    { id: "amenities", label: "Amenities", ref: amenitiesRef },
    { id: "highlights", label: "Highlights", ref: highlightsRef },
    { id: "roomtypes", label: "Room Types", ref: roomtypesRef }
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
          <p className="hotelp">{hotel.overview || "No description available."}</p>
        </div>

{/* Amenities + Highlights side by side (like inclusions/exclusions) */}
<div className="dd-incl-excl-container">
  {/* Amenities */}
  <section
    ref={amenitiesRef}
    id="amenities"
    className="dd-tab-section dd-amenities"
  >
    <h2 className="hotelhead">Amenities</h2>
    {hotel.popularAmenities?.length > 0 ? (
      <>
        <ul className="dd-list dd-amenities-list">
          {(showMoreAmenities
            ? hotel.popularAmenities
            : hotel.popularAmenities.slice(0, limit)
          ).map((a, idx) => (
            <li key={idx}>
              <span className="dd-icon"></span> {a}
            </li>
          ))}
        </ul>
        {hotel.popularAmenities.length > limit && (
          <button
            className="toggle-btn"
            onClick={() => setShowMoreAmenities(!showMoreAmenities)}
          >
            {showMoreAmenities
              ? "- Less"
              : `+ More (${hotel.popularAmenities.length - limit})`}
          </button>
        )}
      </>
    ) : (
      <p>No amenities listed.</p>
    )}
  </section>

  {/* Highlights */}
  <section
    ref={highlightsRef}
    id="highlights"
    className="dd-tab-section dd-highlights"
  >
    <h2 className="hotelhead">Highlights</h2>
    {hotel.highlights?.length > 0 ? (
      <>
        <ul className="dd-list dd-highlights-list">
          {(showMoreHighlights
            ? hotel.highlights
            : hotel.highlights.slice(0, limit)
          ).map((h, idx) => (
            <li key={idx}>
              <span className="dd-icon"></span> {h}
            </li>
          ))}
        </ul>
        {hotel.highlights.length > limit && (
          <button
            className="toggle-btn"
            onClick={() => setShowMoreHighlights(!showMoreHighlights)}
          >
            {showMoreHighlights
              ? "- Less"
              : `+ More (${hotel.highlights.length - limit})`}
          </button>
        )}
      </>
    ) : (
      <p>No highlights listed.</p>
    )}
  </section>
</div>
{/* ROOM TYPES */}
<div className="hotel-section" ref={roomtypesRef}>
  <h2 className="hotelhead">Room Types</h2>
  <p className="hotelp">
    <strong>Type:</strong> {hotel.type || "N/A"} &nbsp; | &nbsp; 
    <strong>Room Type:</strong> {hotel.roomType || "N/A"}
  </p>
</div>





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
        Or email us directly at{" "}
        <a href="mailto:info@dreamznmiiles.in">info@dreamznmiiles.in</a>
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

export default Hoteldetail;
