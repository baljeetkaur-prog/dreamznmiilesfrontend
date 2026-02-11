import React from "react";
import "./Privacypolicy.css";
import { Helmet } from "react-helmet";

const Termsconditions = () => {
  return (
    <>
     <Helmet>
        <title>Terms & Conditions | Dreamznmiiles</title>
        <meta
          name="description"
          content="Read Dreamz N Miiles Terms & Conditions to understand booking policies, payments, cancellations, liabilities, and governing law for travel services."
        />
        <meta
          name="keywords"
          content="Terms and Conditions, Travel bookings, Dreamz N Miiles, Cancellation policy, Payment terms, Travel liability"
        />
        <meta property="og:title" content="Terms & Conditions | Dreamznmiiles" />
        <meta
          property="og:description"
          content="Learn about Dreamz N Miiles booking policies, payment terms, cancellations, and liabilities for safe and transparent travel services."
        />
        <meta property="og:type" content="website" />
      </Helmet>
    <div className="privacy-policy-container">
      <h1>Terms & Conditions</h1>

      <h2>General</h2>
      <ul>
        <li>
          Dreamz n Miiles operates as a B2C & B2B travel service provider, offering
          travel products (flights, hotels, packages, visas, etc.) through
          partner networks.
        </li>
        <li>
          By using our website or services, you agree to abide by these terms.
        </li>
      </ul>

      <h2>Bookings & Payments</h2>
      <ul>
        <li>
          All bookings are subject to availability and confirmation by the
          respective service providers (airlines, hotels, etc.).
        </li>
        <li>Prices are subject to change until payment is received in full.</li>
        <li>
          Payments must be made according to the agreed terms; bookings are
          confirmed only after receipt of full or advance payment.
        </li>
      </ul>

      <h2>Cancellations & Refunds</h2>
      <ul>
        <li>Cancellation charges apply as per the airline, hotel, or vendor policy.</li>
        <li>
          Refunds, if applicable, will be processed within 15 working days after
          receiving confirmation from the vendor.
        </li>
        <li>Service fees charged by Dreamz n Miiles are non-refundable.</li>
      </ul>

      <h2>Responsibilities & Liabilities</h2>
      <ul>
        <li>
          We act solely as an intermediary between B2B agents and service
          providers.
        </li>
        <li>
          We are not liable for delays, cancellations, losses, accidents, or
          changes made by airlines, hotels, or other third parties.
        </li>
        <li>
          Travelers must ensure they possess valid passports, visas, and travel documents.
        </li>
      </ul>

      <h2>Use of Website</h2>
      <ul>
        <li>Content and pricing on our website may change without prior notice.</li>
        <li>
          Unauthorized use, duplication, or distribution of website content is strictly prohibited.
        </li>
      </ul>

      <h2>Governing Law</h2>
      <ul>
        <li>
          These terms are governed by the laws of India, and any disputes shall be
          subject to the jurisdiction of courts in Ludhiana.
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

export default Termsconditions;
