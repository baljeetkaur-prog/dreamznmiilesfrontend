import { useState, useEffect } from "react";
import axios from "axios";
import Select from "react-select";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaUsers,
  FaChild,
  FaMoneyBillWave,
  FaCommentDots,
  FaSuitcaseRolling,
  FaPlaneDeparture,
  FaPlaneArrival,
} from "react-icons/fa";
import "./Flightsearch.css";
import { Helmet } from "react-helmet";

function Flightsearch() {
  const API = process.env.REACT_APP_APIURL;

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
      // 1️⃣ Primary backend (SendGrid)
      await axios.post(`${API}/api/query`, formData);
      toast.success("Request submitted successfully! We will contact you soon.");
    } catch (errBackend) {
      console.warn("Backend SendGrid failed, trying Formspree...", errBackend);

      try {
        // 2️⃣ Formspree fallback
        await axios.post("https://formspree.io/f/xrbajbog", formData, {
          headers: { "Content-Type": "application/json" },
        });
        toast.success("Request submitted successfully! We will contact you soon.");
      } catch (errFormspree) {
        console.warn("Formspree failed, saving in DB only...", errFormspree);

        try {
          // 3️⃣ Final fallback: save in backend only
          await axios.post(`${API}/api/query?sendEmail=false`, formData);
          toast.info("Request submitted successfully! We will contact you soon.");
        } catch (errFinal) {
          console.error("All methods failed:", errFinal);
          toast.error("Could not submit your request. Please try again later.");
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
        <title>Flight Booking & Travel Assistance | Dreamznmiiles | </title>
        <meta
          name="description"
          content="Request flight booking assistance with Dreamz N Miiles. Get expert guidance on flight deals, travel planning, Dubai tour packages, and personalized travel services."
        />
        <meta
          name="keywords"
          content="Dreamz N Miiles, flight booking, flight assistance, Dubai tour packages, travel planning, cheap flights, flight deals, holiday trips, travel experts"
        />
      </Helmet>
    <div className="flight-page">
      {/* Hero Section */}
      <div
        className="flight-hero"
        style={{
          backgroundImage: `url(/images/flightsbg.png)`,
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          height: "600px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
         <div
    style={{
      position: "relative",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.7))",
    }}
  >
    <img
      src="/images/bgdreamznmiiles.png"
      alt="Logo"
      style={{
        width: "400px",
        maxWidth: "100%",
        height: "auto",
      }}
    />
  </div>
        {/* <div className="overlay">
          <h1 className="hero-title">Book Flight Tickets</h1>
          <form className="flight-search-form" onSubmit={handleSearch}>
            <div className="flight-inputs">
              <input
                placeholder="From (e.g., DEL)"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                required
              />
              <input
                placeholder="To (e.g., DXB)"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                required
              />
              <input
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="flight-search-btn">
              Search Flights
            </button>
          </form>
        </div> */}
      </div>

      {/* Why Book with Us Section */}
<div className="flight-info-extra premium-section">
  <h3>Why Book with Us?</h3>
  <div className="premium-items">
    <div className="item">
      <FaPlaneDeparture className="icon" />
      <p><strong>Best Flight Deals:</strong> Compare hundreds of airlines for the cheapest fares.</p>
    </div>
    <div className="item">
      <FaUser className="icon" />
      <p><strong>Personalized Support:</strong> Travel experts guide you at every step.</p>
    </div>
    <div className="item">
      <FaMoneyBillWave className="icon" />
      <p><strong>Transparent Pricing:</strong> No hidden fees, always know what you pay.</p>
    </div>
    <div className="item">
      <FaCommentDots className="icon" />
      <p><strong>24/7 Assistance:</strong> Always available for queries and support.</p>
    </div>
  </div>
</div>


{/* <div
  style={{
    backgroundColor: "#f5f5f5",
    width: "100%",
    padding: "50px 0",
    marginTop: "40px",
  }}
>
  <div
    className="flight-faq"
    style={{
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "0 20px",
    }}
  >
    <h3>Frequently Asked Questions</h3>
    <details>
      <summary>Can I change or cancel my flight?</summary>
      <p>
        Yes, most airlines allow changes or cancellations, but fees may
        apply. Check airline policies carefully.
      </p>
    </details>
    <details>
      <summary>Do you offer refunds?</summary>
      <p>
        Refund policies vary by airline and fare type. Contact customer
        support for assistance with refunds.
      </p>
    </details>
    <details>
      <summary>Are there any hidden fees?</summary>
      <p>No hidden fees. The price you see is the price you pay.</p>
    </details>
    <details>
      <summary>How early should I book my flight?</summary>
      <p>
        Booking at least 3-4 weeks in advance usually ensures better prices
        and more options.
      </p>
    </details>
    <details>
      <summary>Can I earn frequent flyer miles?</summary>
      <p>
        Yes! Simply enter your frequent flyer number during booking to
        accumulate miles.
      </p>
    </details>
    <details>
      <summary>What happens if my flight is delayed or canceled?</summary>
      <p>
        We provide real-time updates and assistance in rebooking or refunds
        to minimize your inconvenience.
      </p>
    </details>
  </div>
</div> */}
 <div className="flight-page">
    {/* Form Section with Heading and Background */}
    <div
      style={{
        backgroundColor: "#153245F2",
        width: "100vw",
        padding: "50px 20px", // top-bottom padding + some horizontal padding
        boxSizing: "border-box",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          width: "100%",
        }}
      >
        {/* Heading and Paragraph */}
        <h2 style={{ textAlign: "center", marginBottom: "20px", fontSize:'1.8rem', fontWeight:'700', color: '#fff' }}>
          Request Flight Assistance
        </h2>
        <p style={{ textAlign: "center", marginBottom: "40px", fontSize:'14px', color:"#fff" }}>
          Fill out the form and our flight experts will contact you to help you find the best flights for your schedule and budget.
        </p>

        {/* Booking Form */}
        <form className="booknow-form" onSubmit={handleSubmit}>
          {/* Row 1: Name & Email */}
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

          {/* Row 2: Phone & Package */}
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
                  label: `${pkg.title} (${pkg.days} Days) - ₹${pkg.price}`,
                }))}
                value={
                  packages
                    .map((pkg) => ({ value: pkg.title, label: pkg.title }))
                    .find((option) => option.value === formData.package) || null
                }
                onChange={(option) =>
                  setFormData({ ...formData, package: option.value })
                }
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

          <button type="submit" className="flightsubmit-btn" disabled={loading}>
            {loading ? "Sending..." : "Submit Request"}
          </button>
        </form>
      </div>
    </div>
  </div>


    </div>
    </>
  );
}

export default Flightsearch;
