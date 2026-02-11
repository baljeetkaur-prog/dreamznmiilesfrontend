import React from "react";
import "./Privacypolicy.css";
import { Helmet } from "react-helmet";

const Refundpolicy = () => {
  return (
    <>
    <Helmet>
        <title>Refund & Cancellation Policy | Dreamznmiiles</title>
        <meta
          name="description"
          content="Read Dreamz N Miiles Refund & Cancellation Policy to understand booking cancellations, refunds, non-refundable services, and amendments."
        />
        <meta
          name="keywords"
          content="Refund Policy, Cancellation Policy, Travel bookings, Dreamz N Miiles, Booking amendments, Travel services"
        />
        <meta property="og:title" content="Refund & Cancellation Policy | Dreamznmiiles" />
        <meta
          property="og:description"
          content="Learn about Dreamz N Miiles refund rules, cancellation charges, and non-refundable services to ensure transparent travel bookings."
        />
        <meta property="og:type" content="website" />
      </Helmet>
    <div className="privacy-policy-container">
      <h1>Refund & Cancellation Policy</h1>
      <p>
        At Dreamz n Miiles, we value transparency in all our dealings with our
        B2B partners. This policy outlines the conditions under which
        cancellations and refunds are processed.
      </p>

      <h2>General Conditions</h2>
      <ul>
        <li>
          All bookings made through Dreamz n Miiles are subject to the
          cancellation and refund policies of the respective service providers
          (airlines, hotels, cruises, tour operators, etc.).
        </li>
        <li>
          In addition, Dreamz n Miiles may charge a service fee for handling
          cancellations or amendments.
        </li>
      </ul>

      <h2>Cancellations by Partners</h2>
      <ul>
        <li>
          Requests must be submitted in writing (email or official request) to{" "}
          <a href="mailto:info@dreamznmiiles.com">info@dreamznmiiles.com</a>.
        </li>
        <li>
          Cancellation charges depend on:
          <ul>
            <li>Airlines / Hotels / Vendors: As per their policies.</li>
            <li>Dreamz n Miiles service fee: Non-refundable.</li>
          </ul>
        </li>
        <li>
          No-shows or last-minute cancellations (within 24 hours of
          travel/check-in) will generally incur 100% charges.
        </li>
      </ul>

      <h2>Refunds</h2>
      <ul>
        <li>
          Refunds, if applicable, will be initiated only after receiving the
          corresponding refund from the airline, hotel, or vendor.
        </li>
        <li>
          Processing time: 7–14 working days (may vary depending on vendor
          response).
        </li>
        <li>Refunds will be made to the original mode of payment.</li>
      </ul>

      <h2>Non-Refundable Services</h2>
      <ul>
        <li>
          Visa application fees, travel insurance, and certain promotional
          offers or packages are strictly non-refundable once booked.
        </li>
      </ul>

      <h2>Amendments & Rescheduling</h2>
      <ul>
        <li>
          Changes to bookings (dates, names, destinations) may be treated as
          cancellations and new bookings in many cases, subject to provider
          policies.
        </li>
        <li>Additional charges may apply.</li>
      </ul>

      <h2>Force Majeure</h2>
      <ul>
        <li>
          In cases of natural disasters, strikes, government regulations,
          pandemics, or other force majeure events, refund rules will follow the
          policies of the respective service providers.
        </li>
      </ul>

      <p style={{ marginTop: "2rem", fontSize: "0.9rem", color: "#666" }}>
        <strong>Note:</strong> Dreamz n Miiles acts solely as an intermediary
        between partners and service providers. Our liability is limited to the
        amount received from vendors after deducting applicable service fees.
      </p>
    </div>
    </>
  );
};

export default Refundpolicy;
