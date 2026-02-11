import React, { useState, useEffect } from "react";
import "./Herosearchsection.css";
import SearchSection from "./Searchsection";
import { Link } from "react-router-dom";

const images = [
  "/images/traveler1-min.jpg",
  "/images/dubaimuseum2.jpg",
  "/images/up3-min.jpg"
];

const HeroSection = ({ onSearch }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // change slide every 5 seconds

    return () => clearInterval(interval);
  }, []);

  // Manual slide handlers
  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  return (
    <>
      <div className="hero-container">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Slide ${index}`}
            className={`hero-background ${
              index === currentIndex ? "active" : ""
            }`}
          />
        ))}
        <div className="herooverlay" />

        {/* Arrows */}
        <div className="hero-arrow left-arrow" onClick={prevSlide}>
          &#10094;
        </div>
        <div className="hero-arrow right-arrow" onClick={nextSlide}>
          &#10095;
        </div>

        <div className="hero-content">
          <h3>Turning Miles into Memories</h3>
          <p>Explore beyond boundaries, create memories without limits</p>

          <div className="hero-buttons">
            <Link to="/contact" className="hero-btn">Contact Us</Link>
            <Link to="/about" className="hero-btn hero-btn-secondary">About Us</Link>
          </div>
        </div>
      </div>

      <div className="herosearch-overlay">
        <div className="herosearch-overlay-container">
          <SearchSection onSearch={onSearch} />
        </div>
      </div>
    </>
  );
};

export default HeroSection;
