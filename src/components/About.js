import React from "react";
import { Link } from "react-router-dom";
import "./About.css";
import Testimonialsection from "./Testimonialsection"
import { FaPlane, FaHotel, FaUmbrellaBeach, FaBuilding, FaCar, FaShip, FaFileAlt, FaBullseye, FaEye, FaNetworkWired, FaDollarSign, FaUserTie, FaLaptop, FaShieldAlt, FaRupeeSign } from "react-icons/fa";
import { Helmet } from "react-helmet";

const About = () => {
  return (
    <>
     <Helmet>
        <title>About Dreamznmiiles | Dubai Tour Packages & Travel Services</title>
        <meta
          name="description"
          content="Learn about Dreamz N Miiles, a leading travel company offering Dubai tour packages, B2C & B2B travel solutions, corporate trips, and personalized travel experiences. Discover our mission, vision, and journey."
        />
        <meta
          name="keywords"
          content="Dreamz N Miiles, Dubai tour packages, travel company, B2C travel solutions, B2B travel services, corporate travel, holiday packages, MICE travel, destination management, travel agency Dubai"
        />
      </Helmet>
      {/* Banner */}
      <div className="about-banner">
        <img
          src="/images/dubaiaboutbanner.jpg"
          alt="About DreamzNmiiles"
          className="about-banner-img"
        />
        <div className="about-banner-overlay">
          <h1>About Dreamz N Miiles</h1>
          <p>Turning Your Travel Dreams Into Miles of Memories</p>
        </div>
      </div>

      {/* Breadcrumb */}
      <nav className="breadcrumb-container" aria-label="breadcrumb">
        <ol className="breadcrumb-list">
          <li>
            <Link to="/" className="breadcrumb-link">Home</Link> ›
          </li>
          <li aria-current="page" className="breadcrumb-current">About Us</li>
        </ol>
      </nav>

      {/* Two Column Section: Image Left, Text Right */}
      <section className="about-two-column">
        <div className="about-two-column-image">
          <img src="/images/longbg1.webp" alt="Our Team" />
        </div>
        <div className="about-two-column-text">
          <h5 className="about-pre-heading">Best Travel Experience</h5>
          <h2>Welcome to Dreamz N Miiles</h2>
          <p>
            Dreamz N Miiles is more than just a travel company – we are storytellers,
            dream-makers, and companions in your journey of exploration.
          </p>
          <p>
            Since our inception, we’ve been committed to making travel experiences
            seamless, affordable, and truly memorable. Whether it’s a relaxing
            holiday, a corporate trip, or a once-in-a-lifetime adventure, we combine
            technology, expertise, and personalized service to make your journeys
            stress-free and unforgettable.
          </p>
          <p>
            Our team is dedicated to crafting unique travel experiences tailored to
            your preferences, ensuring that every journey is not just a trip, but a
            story to cherish for a lifetime.
          </p>
          <div style={{ marginTop: "20px" }}>
            <Link to="/destinations" className="about-cta-btn-small">
              Start Planning Your Trip
            </Link>
          </div>
        </div>
      </section>

      {/* Our Journey Section */}
{/* Our Journey Section */}
<section
  className="about-journey-section"
  style={{
    position: "relative",
    backgroundImage: `linear-gradient(rgba(255,255,255,0.93), rgba(255,255,255,0.93)), url('/images/mapnew.png')`,
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
  }}
>

  <div className="about-journey-container">
    <h2 style={{ textAlign: 'center' }}>Our Journey</h2>
    <p className="about-journey-paragraph">
      <strong>Dreamz N Miiles</strong> started as a small initiative and has grown into a dynamic B2C & B2B travel solutions provider, empowering travel agents, tour operators, and corporate partners to deliver memorable travel experiences to their clients.
      <br />
      Our journey is driven by innovation, reliability, and trust. We specialize in:
    </p>
    <ul className="about-journey-list">
      <li><strong>FIT (Free Independent Travelers):</strong> Flexible and personalized itineraries.</li>
      <li><strong>Groups & Series Departures:</strong> Smooth arrangements for leisure groups, incentives, and student travel.</li>
      <li><strong>MICE (Meetings, Incentives, Conferences & Exhibitions):</strong> Comprehensive solutions for corporate events worldwide.</li>
      <li><strong>Destination Management:</strong> Expertise and partnerships in both popular and emerging destinations.</li>
    </ul>
    <p className="about-journey-paragraph">
      Today, Dreamz N Miiles continues to expand its global presence, supporting our partners with seamless, cost-effective, and world-class travel services. Every solution we provide is designed to make travel effortless, inspiring, and unforgettable.
    </p>
  </div>
</section>




      {/* Three Cards Section */}
<section className="about-cards-section">
  <div className="about-cards-container">

    {/* Card 1 */}
    <div className="about-card">
      <div className="about-card-icon"><FaPlane size={32} /></div>
      <h3>Air Ticketing</h3>
      <p>B2B & B2C ticketing with competitive fares through consolidator networks (Domestic & International).</p>
    </div>

    {/* Card 2 */}
    <div className="about-card">
      <div className="about-card-icon"><FaHotel size={32} /></div>
      <h3>Hotel Bookings & Resorts</h3>
      <p>Exclusive rates with leading hospitality groups across India & abroad.</p>
    </div>

    {/* Card 3 */}
    <div className="about-card">
      <div className="about-card-icon"><FaUmbrellaBeach size={32} /></div>
      <h3>Holiday Packages</h3>
      <p>Curated leisure tours, luxury getaways, and adventure holidays.</p>
    </div>

    {/* Card 4 */}
    <div className="about-card">
      <div className="about-card-icon"><FaBuilding size={32} /></div>
      <h3>Corporate Travel Solutions</h3>
      <p>Tailored packages for MICE (Meetings, Incentives, Conferences, Exhibitions).</p>
    </div>

    {/* Card 5 */}
    <div className="about-card">
      <div className="about-card-icon"><FaCar size={32} /></div>
      <h3>Transfers & Ground Handling</h3>
      <p>Airport pick-up/drop, chauffeur services, luxury cars, and local transport.</p>
    </div>

    {/* Card 6 */}
    <div className="about-card">
      <div className="about-card-icon"><FaShip size={32} /></div>
      <h3>Cruises & Experiences</h3>
      <p>Specialized itineraries including cruises, safaris, and cultural tours.</p>
    </div>

    {/* Card 7 */}
    <div className="about-card">
      <div className="about-card-icon"><FaFileAlt size={32} /></div>
      <h3>Visa Assistance</h3>
      <p>End-to-end support for travel visas, insurance, and documentation.</p>
    </div>

  </div>
</section>
{/* Director's Message Section */}
{/* <section className="about-director-section">
  <div className="about-director-container">
    <div className="about-director-image">
      <img src="/images/director.jpg" alt="Director" />
    </div>
    <div className="about-director-text">
      <h5 className="about-pre-heading">Message from Our Director</h5>
      <h2>John Doe</h2>
      <p>
        At <strong>DreamzNmiiles</strong>, our vision is to make every travel experience
        extraordinary. With a passion for exploration and a dedication to service, we
        ensure that every journey we craft is seamless, inspiring, and unforgettable.
        <br /><br />
        We believe in connecting people with the world, building memories, and turning
        dreams into reality. Your trust drives us to innovate and deliver excellence
        in every adventure.
      </p>
      <div style={{ marginTop: "20px" }}>
        <Link to="/contact" className="about-cta-btn-small">
          Contact Us
        </Link>
      </div>
    </div>
  </div>
</section> */}
{/* Mission & Vision Section */}
{/* Mission & Vision Section */}
<section className="about-mission-vision-section">
  <div className="about-mv-container">

    {/* Mission Card */}
    <div className="about-mv-card">
      <div className="about-card-icon">
        <FaBullseye size={36} /> {/* Mission Icon */}
      </div>
      <h3>Our Mission</h3>
      <p>
        At <strong>Dreamz N Miiles</strong>, our mission is to build lasting partnerships by providing seamless, innovative, and customer-centric travel solutions. 
        <br /><br />
        We empower our partners—including travel agents, tour operators, and corporates—to grow and deliver unforgettable travel experiences to their clients while maintaining reliability, affordability, and excellence.
      </p>
    </div>

    {/* Vision Card */}
    <div className="about-mv-card">
      <div className="about-card-icon">
        <FaEye size={36} /> {/* Vision Icon */}
      </div>
      <h3>Our Vision</h3>
      <p>
        Our vision is to become the most trusted B2C & B2B travel partner, recognized for excellence, integrity, and innovation in the global travel industry.
        <br /><br />
        We aim to transform the way our partners and their clients experience travel by delivering premium, tailored, and unforgettable solutions that inspire, delight, and create lifelong memories.
      </p>
    </div>

  </div>
</section>

<section className='customerfeedback'>
<Testimonialsection/>
</section>
<section className="about-whyus-section">
  <h2>Why Partner With Us?</h2>
  <div className="about-whyus-list">
    <div className="whyus-item">
      <FaNetworkWired className="whyus-icon" />
      <p>
        <strong>Strong supplier network</strong> across key global destinations. 
        Connect seamlessly with trusted partners and enjoy exclusive access to top deals and services worldwide.
      </p>
    </div>
    <div className="whyus-item">
      <FaRupeeSign className="whyus-icon" />
      <p>
        <strong>Competitive B2C & B2B pricing</strong> with real-time confirmations. 
        Our rates are optimized for your business, ensuring maximum profitability and instant booking confirmations.
      </p>
    </div>
    <div className="whyus-item">
      <FaUserTie className="whyus-icon" />
      <p>
        <strong>Dedicated relationship managers</strong> for personalized support. 
        Our experts are available to guide you through every step, helping you solve issues quickly and efficiently.
      </p>
    </div>
    <div className="whyus-item">
      <FaLaptop className="whyus-icon" />
      <p>
        <strong>Technology-driven booking systems</strong> for efficiency. 
        Experience fast, intuitive, and secure booking platforms designed to streamline your workflow and save time.
      </p>
    </div>
    <div className="whyus-item">
      <FaShieldAlt className="whyus-icon" />
      <p>
        <strong>Transparent policies</strong> and reliable back-end support. 
        Know exactly what to expect with clear terms, comprehensive documentation, and a support team that has your back.
      </p>
    </div>
  </div>
</section>







    </>
  );
};

export default About;
