import React, { useState, useEffect } from "react";
import "./Bookingform.css";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaUsers,
  FaChild,
  FaMoneyBillWave,
  FaCommentDots,
  FaSuitcase,
  FaSuitcaseRolling,
 FaPlaneDeparture, FaPlaneArrival
} from "react-icons/fa";
import axios from "axios";
import Select from "react-select";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Helmet } from "react-helmet";

const Bookingform = () => {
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

  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(false);
  const API = process.env.REACT_APP_APIURL;

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await axios.get(`${API}/api/admin/packages`);
        setPackages(res.data);
      } catch (err) {
        console.error("Error fetching packages:", err);
      }
    };
    fetchPackages();
  }, [API]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    // 1️⃣ Try sending to backend (SendGrid)
    await axios.post(`${API}/api/query`, formData);
    toast.success("Booking submitted successfully, we will contact you soon!");

  } catch (errBackend) {
    console.warn("Backend SendGrid failed, trying Formspree...", errBackend);

    try {
      // 2️⃣ Try sending via Formspree
      await axios.post("https://formspree.io/f/xrbajbog", formData, {
        headers: { "Content-Type": "application/json" },
      });
      toast.success("Booking submitted successfully, we will contact you soon!");
    } catch (errFormspree) {
      console.warn("Formspree also failed:", errFormspree);

      try {
        // 3️⃣ Final fallback: save in backend only, mark as unsent
        await axios.post(`${API}/api/query?sendEmail=false`, formData);
        toast.info(
          "Booking submitted successfully, we will contact you soon!"
        );
      } catch (errFinal) {
        console.error("All methods failed:", errFinal);
        toast.error("Could not submit booking. Please try again later.");
      }
    }
  } finally {
    setLoading(false);
    setFormData({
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
  }
};



  return (
    <>
     <Helmet>
        <title>Book Your Trip | Dreamznmiiles</title>
        <meta
          name="description"
          content="Book your trip with Dreamz N Miiles. Fill out our travel booking form to get personalized travel plans, package options, and expert assistance for your next adventure."
        />
        <meta
          name="keywords"
          content="Dreamz N Miiles, travel booking, Dubai tour packages, holiday booking form, personalized travel plans, book trip online"
        />
        <meta property="og:title" content="Book Your Trip | Dreamznmiiles" />
        <meta
          property="og:description"
          content="Book your next adventure with Dreamz N Miiles. Fill out our booking form for personalized travel plans and packages."
        />
        <meta property="og:type" content="website" />
      </Helmet>
    <section className="booknow-section">
      {/* Top Image Section */}
      <div className="booknow-hero-image">
        <img src="/images/book.png" alt="Travel" />
        <div className="zigzag-bottom"></div>
      </div>

      {/* Form Section */}
      <div className="booknow-container">
        <div className="booknow-form-wrapper">
          <h2>Book Your Trip Now</h2>
          <p>Fill out the form and our team will contact you with personalized options.</p>

        <form className="booknow-form" onSubmit={handleSubmit}>
  {/* Row 1: Name, Email */}
  <div className="form-row">
    <div className="input-group">
      <FaUser className="input-icon" />
      <input
        type="text"
        name="name"
        placeholder="Full Name*"
        value={formData.name}
        onChange={handleChange}
        required
      />
    </div>
    <div className="input-group">
      <FaEnvelope className="input-icon" />
      <input
        type="email"
        name="email"
        placeholder="Email Address*"
        value={formData.email}
        onChange={handleChange}
        required
      />
    </div>
  </div>

  {/* Row 2: Phone, Package */}
  <div className="form-row">
    <div className="input-group">
      <FaPhone className="input-icon" />
      <input
        type="tel"
        name="phone"
        placeholder="Phone Number*"
        value={formData.phone}
        onChange={handleChange}
        required
      />
    </div>
  <div className="input-group">
  <FaSuitcaseRolling className="input-icon" />
<Select
className="package-select"
  classNamePrefix="react-select"
  options={packages.map((pkg) => ({
    value: pkg.title,
    label: (
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {`${pkg.title} (${pkg.days} Days) - ₹${pkg.price}`}
      </div>
    ),
  }))}
  value={
    packages
      .map((pkg) => ({
        value: pkg.title,
        label: (
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <FaSuitcase style={{ color: "#0077b6" }} />
            {`${pkg.title} (${pkg.days} Days) - ₹${pkg.price}`}
          </div>
        ),
      }))
      .find((option) => option.value === formData.package) || null
  }
  onChange={(option) => setFormData({ ...formData, package: option.value })}
  placeholder="Package Interested In*"
  isSearchable={false}
/>

</div>

  </div>

  {/* Row 3: Travel Dates */}
<div className="form-row">
  <div className="input-group">
    <FaPlaneDeparture className="input-icon" />
    <input
      type="date"
      name="travelFrom"
      value={formData.travelFrom}
      onChange={handleChange}
      required
    />
  </div>
  <div className="input-group">
    <FaPlaneArrival className="input-icon" />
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
    <div className="input-group">
      <FaUsers className="input-icon" />
      <input
        type="number"
        name="adults"
        placeholder="No. of Adults"
        value={formData.adults}
        onChange={handleChange}
      />
    </div>
    <div className="input-group">
      <FaChild className="input-icon" />
      <input
        type="number"
        name="children"
        placeholder="No. of Children"
        value={formData.children}
        onChange={handleChange}
      />
    </div>
    <div className="input-group">
      <FaMoneyBillWave className="input-icon" />
      <input
        type="text"
        name="budget"
        placeholder="Budget Range"
        value={formData.budget}
        onChange={handleChange}
      />
    </div>
  </div>

  {/* Row 5: Message */}
  <div className="input-group textarea-group">
    <FaCommentDots className="input-icon textarea-icon" />
    <textarea
      name="message"
      placeholder="Special Requirements / Message..."
      value={formData.message}
      onChange={handleChange}
    />
  </div>

  <button type="submit" className="submit-btn" disabled={loading}>
    {loading ? "Sending..." : "Submit Booking"}
  </button>
</form>

        </div>
      </div>
    </section>
    </>
  );
};

export default Bookingform;
