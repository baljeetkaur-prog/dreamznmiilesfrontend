import React from "react";
import "./Privacypolicy.css";
import { Helmet } from "react-helmet";

const Privacypolicy = () => {
  return (
    <>
     <Helmet>
        <title>Privacy Policy | Dreamznmiiles</title>
        <meta
          name="description"
          content="Read Dreamz N Miiles Privacy Policy to understand how we collect, use, and protect your personal information while providing travel services."
        />
        <meta
          name="keywords"
          content="Privacy Policy, Dreamz N Miiles, travel bookings, personal data, data protection, customer privacy"
        />
        <meta property="og:title" content="Privacy Policy | Dreamznmiiles" />
        <meta
          property="og:description"
          content="Learn how Dreamz N Miiles collects, uses, and protects your personal information while offering travel services."
        />
        <meta property="og:type" content="website" />
      </Helmet>
    <div className="privacy-policy-container">
      <h1>Privacy Policy</h1>
      <p>
        Dreamz n Miiles (“we,” “our,” or “us”) values your privacy. This policy
        explains how we collect, use, and protect your information when you use
        our website and services.
      </p>

      <h2>Information We Collect</h2>
      <ul>
        <li>Personal details (Name, Email, Phone, WhatsApp, Address) submitted via enquiry forms.</li>
        <li>Booking-related details such as travel dates, destinations, and preferences.</li>
        <li>Technical information (cookies, IP address, browser type) for analytics purposes.</li>
      </ul>

      <h2>How We Use Your Information</h2>
      <ul>
        <li>To process enquiries and bookings.</li>
        <li>To communicate updates, offers, and confirmations.</li>
        <li>To improve our services and customer support.</li>
        <li>To comply with legal and regulatory requirements.</li>
      </ul>

      <h2>Sharing of Information</h2>
      <ul>
        <li>We may share relevant booking details with airlines, hotels, visa offices, or service providers solely to fulfill your travel requests.</li>
        <li>We do not sell or trade your personal data.</li>
      </ul>

      <h2>Data Security</h2>
      <ul>
        <li>We use secure systems and access controls to protect your data.</li>
        <li>However, we cannot guarantee absolute security due to the nature of online transactions.</li>
      </ul>

      <h2>Your Rights</h2>
      <p>
        You can request corrections, updates, or deletion of your data by
        contacting us at{" "}
        <a href="mailto:info@dreamznmiiles.com">info@dreamznmiiles.com</a>.
      </p>

      <p style={{ marginTop: "2rem", fontSize: "0.9rem", color: "#666" }}>
        <strong>Note:</strong> Dreamz n Miiles acts solely as an intermediary
        between partners and service providers. Our liability is limited to the
        amount we receive from vendors after deducting applicable service fees.
      </p>
    </div>
    </>
  );
};

export default Privacypolicy;
