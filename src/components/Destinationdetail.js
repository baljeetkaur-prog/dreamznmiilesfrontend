import React, { useState, useRef, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { FaPlaneDeparture, FaMapMarkerAlt, FaCalendarAlt, FaStar } from "react-icons/fa";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import "./Destinationdetail.css";

const Destinationdetail = () => {
 const { slug } = useParams();


  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchFrom, setSearchFrom] = useState("");
  const [searchTo, setSearchTo] = useState("");
  const [searchMonth, setSearchMonth] = useState("");
  const [activeTab, setActiveTab] = useState("photos");
const [hasUserScrolled, setHasUserScrolled] = useState(false);
  const [currentImg, setCurrentImg] = useState(0);
  const [buttonMargins, setButtonMargins] = useState([]);
  const [selectedDay, setSelectedDay] = useState(1);
  const [hoveredDay, setHoveredDay] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  
    const today = new Date();
  today.setHours(0, 0, 0, 0);
    const [monthToShow, setMonthToShow] = useState(today); 
    const [relatedDestinations, setRelatedDestinations] = useState([]);
useEffect(() => {
  const fetchRelatedDestinations = async () => {
    try {
      const res = await axios.get(`${API}/api/admin/packages`);
      const others = res.data.filter(
        (d) => d._id !== destination?._id // use destination._id if available
      );
      setRelatedDestinations(others.slice(0, 4));
    } catch (err) {
      console.error("Failed to fetch related destinations", err);
    }
  };

  if (destination) fetchRelatedDestinations(); // only fetch after destination is loaded
}, [destination]);
  

  
  const limit = 3;
  const handleScroll = (id) => {
  if (!hasUserScrolled) return; // block auto-switch on load
  setActiveTab(id);
};
useEffect(() => {
  const tabs = Object.keys(sectionsRef.current);

  const onScroll = () => {
    if (!hasUserScrolled) return; // <- prevent auto tab switch on load

    const scrollPos = window.scrollY + 150;
    let current = null;

    for (let i = 0; i < tabs.length; i++) {
      const tab = tabs[i];
      const section = sectionsRef.current[tab];
      if (section && scrollPos >= section.offsetTop) {
        current = tab;
      }
    }

    if (current && current !== activeTab) {
      setActiveTab(current);
    }
  };

  const handleUserScroll = () => setHasUserScrolled(true);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("scroll", handleUserScroll, { passive: true });

  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("scroll", handleUserScroll);
  };
}, [activeTab, hasUserScrolled]);




  const [showMoreInc, setShowMoreInc] = useState(false);
  const [showMoreExc, setShowMoreExc] = useState(false);

  const toggleInc = () => setShowMoreInc((prev) => !prev);
  const toggleExc = () => setShowMoreExc((prev) => !prev);
  const API=process.env.REACT_APP_APIURL

const sectionsRef = useRef({
  photos: null,
  inclusions: null,
  exclusions: null,
  hotels: null,
  departureDates: null,
  termsConditions: null,
  itinerary: null,
  about: null,
  activities: null,
});

  // Fetch destination from backend
// Fetch destination from backend
useEffect(() => {
  const fetchDestination = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/api/admin/packages`);
      const allPackages = res.data;

      const matched = allPackages.find(pkg => {
        const pkgSlug = pkg.title
          ?.toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
        return pkgSlug === slug;
      });

      if (matched) {
        setDestination(matched);
      } else {
        setError("No package found for this destination.");
      }
    } catch (err) {
      setError("Failed to fetch destination data.");
    } finally {
      setLoading(false);
    }
  };

  fetchDestination();
}, [slug]);



  // Scroll sync for tabs
useEffect(() => {
  const tabs = Object.keys(sectionsRef.current);

  const onScroll = () => {
    const scrollPos = window.scrollY + 150; // adjust if needed
    let current = null;

    for (let i = 0; i < tabs.length; i++) {
      const tab = tabs[i];
      const section = sectionsRef.current[tab];
      if (section && scrollPos >= section.offsetTop) {
        current = tab;
      }
    }

    if (current && current !== activeTab) {
      setActiveTab(current);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}, []); // only run once on mount


  // Scroll sync for itinerary day selection
  useEffect(() => {
    if (!selectedDay || !destination?.itinerary) return;

    const detailsContainer = document.querySelector(".dd-day-details-list");
    const daySlider = document.querySelector(".dd-day-slider");
    const activeDetail = document.getElementById(`day-detail-${selectedDay}`);
    const activeBtn = daySlider?.querySelector(`button.dd-day-btn.active`);

    if (!detailsContainer || !daySlider || !activeDetail || !activeBtn) return;

    const detailRect = activeDetail.getBoundingClientRect();
    const containerRect = detailsContainer.getBoundingClientRect();
    const detailOffsetTop = detailRect.top - containerRect.top;

    const btnRect = activeBtn.getBoundingClientRect();
    const sliderRect = daySlider.getBoundingClientRect();
    const btnOffsetTop = btnRect.top - sliderRect.top;

    const diff = detailOffsetTop - btnOffsetTop;

    daySlider.scrollBy({
      top: diff,
      behavior: "smooth",
    });
  }, [selectedDay, destination?.itinerary]);

if (loading) {
  return (
    <div className="dd-loader-wrapper">
      <div className="dd-loader-spinner"></div>
      <p>Loading package details...</p>
    </div>
  );
}
if (error || !destination) {
  return (
    <div className="dd-notfound">
      <h2>Destination Not Found</h2>
      <p>Sorry, no details found for <strong>{slug}</strong>.</p>
      <Link to="/destinations" className="dd-btn">Back to Destinations</Link>
    </div>
  );
}

  const {
    images = [],
    price = "N/A",
    days = "",
    title = "",
    shortDescription = "",
    itinerary = [],
    inclusions = [],
    exclusions = [],
    termsConditions = [],
    hotels = [],
    availableDates = [],
    policies = {},
    activities = [],
  } = destination;
  const hasValidHotels = hotels?.some(
  (hotel) =>
    hotel.name?.trim() || hotel.city?.trim() || hotel.rating || hotel.nights
);
const hasValidItinerary = itinerary?.some(
  (day) => day.title?.trim() || day.description?.trim()
);






  const available = availableDates.map(d => {
    const date = new Date(d);
    date.setHours(0, 0, 0, 0);
    return date;
  });
  

const handleSearch = (e) => {
  e.preventDefault();
  if (!searchMonth) return;

  const [year, month] = searchMonth.split("-").map(Number);
  if (!year || !month) return;

  const matchedDate = available.find(
    (d) => d.getFullYear() === year && d.getMonth() === month - 1
  );

  if (matchedDate) {
    setSelectedDate(matchedDate); // select the date
    setMonthToShow(new Date(year, month - 1, 1)); // show month

    // scroll after state updates
    setTimeout(() => {
      const section = sectionsRef.current.departureDates;
      section?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100); // small delay ensures DOM updated
  } else {
    alert("No available dates in the selected month.");
  }
};



  const prevImage = () => setCurrentImg(curr => (curr === 0 ? images.length - 1 : curr - 1));
  const nextImage = () => setCurrentImg(curr => (curr === images.length - 1 ? 0 : curr + 1));
const handleTabClick = (tabId) => {
  setActiveTab(tabId);
  const section = sectionsRef.current[tabId];
  const scrollWrapper = document.querySelector(".scroll-wrapper");

  if (section && scrollWrapper) {
    const wrapperTop = scrollWrapper.getBoundingClientRect().top;
    const sectionTop = section.getBoundingClientRect().top;
    const offset = 120; // sticky header offset
    const scrollTop = scrollWrapper.scrollTop + (sectionTop - wrapperTop) - offset;

    scrollWrapper.scrollTo({ top: scrollTop, behavior: "smooth" });
  }
};




  
  

  return (
    <div className="dd-page">
      {/* Top Search Bar */}
  {/* Top Search Bar */}
<section className="dd-search-bar">
  <div className="dd-search-container">
<form className="dd-search-form" onSubmit={handleSearch}>
      <div className="dd-search-group">
        <label htmlFor="search-from">Departure From</label>
        <FaPlaneDeparture className="dd-search-icon" />
        <input
          id="search-from"
          type="text"
          placeholder="City or Airport"
          value={searchFrom}
          onChange={(e) => setSearchFrom(e.target.value)}
          required
        />
      </div>

      <div className="dd-search-group">
        <label htmlFor="search-to">Destination</label>
        <FaMapMarkerAlt className="dd-search-icon" />
        <input
          id="search-to"
          type="text"
          value={title}
          disabled
        />
      </div>

      <div className="dd-search-group">
       <label htmlFor="search-month">Month (Select)</label>
<input
  type="text"
  placeholder="Select Month"
  value={searchMonth}
  onFocus={(e) => e.target.type = "month"}
  onBlur={(e) => e.target.type = searchMonth ? "month" : "text"}
  onChange={(e) => setSearchMonth(e.target.value)}
  required
/>


      </div>

      <button type="submit" className="dd-btn dd-btn-primary">
        Search
      </button>
    </form>
  </div>
</section>


      {/* Breadcrumb */}
<nav className="ddpage-breadcrumb-container" aria-label="breadcrumb">
  <div className="ddpage-breadcrumb-inner">
    <ol className="ddpage-breadcrumb-list">
      <li>
        <Link to="/" className="ddpage-breadcrumb-link">Home</Link> ›
      </li>
      <li>
        <Link to="/destinations" className="ddpage-breadcrumb-link">Destinations</Link> ›
      </li>
      <li aria-current="page" className="ddpage-breadcrumb-current">{title}</li>
    </ol>
  </div>
</nav>




      {/* Seller and Price bar */}
      <h2 className="dd-destination-name">{title}</h2>

      <div className="dd-seller-price-bar">
        <div className="seller-info">
          <p className="dd-seller-price">Seller: Dreamz N Miiles</p>
          <small className="seller-note">
            You can now directly communicate with the Seller of this package.
          </small>
        </div>
        <div className="price-days-buttons">
          <div className="price-days">
           <span className="price" title="Starting from price">
    INR {price.toLocaleString("en-IN")}/- Only
  </span>
            <span className="days">{days}</span>
          </div>
          <div className="buttons">
            <Link to="/contact"><button className="btn contact">Contact Us</button></Link>
            <Link to="/bookingform"><button className="btn enquire">Enquire Now</button></Link>
          </div>
        </div>
      </div>

      {/* Tabs */}
<div className="dd-tabs">
  {[
    { id: "photos", label: "Photos" },
    { id: "inclusions", label: "Inclusions" },
    ...(hasValidHotels ? [{ id: "hotels", label: "Hotels" }] : []),
    { id: "departureDates", label: "Departure Dates" },
    { id: "termsConditions", label: "T & C" },
    ...(hasValidItinerary ? [{ id: "itinerary", label: "Detailed Itinerary" }] : []),
    { id: "about", label: "About the Place" },
    { id: "activities", label: "Things to Do" },
  ].map(({ id, label }) => (
    <button
      key={id}
      className={`dd-tab-btn ${activeTab === id ? "active" : ""}`}
      onClick={() => handleTabClick(id)}
    >
      {label}
    </button>
  ))}
</div>

      {/* Photos */}
      <section
        ref={(el) => (sectionsRef.current.photos = el)}
        id="photos"
        className="dd-tab-section"
      >
        {images.length > 0 ? (
          <>
            <div className="dd-carousel">
              <img
                src={images[currentImg]}
                alt={`${title} image ${currentImg + 1}`}
                className="dd-carousel-image"
                draggable={false}
              />
              <button
                className="dd-carousel-btn dd-carousel-btn-left"
                onClick={prevImage}
                aria-label="Previous Image"
                disabled={images.length <= 1}
              >
                ‹
              </button>
              <button
                className="dd-carousel-btn dd-carousel-btn-right"
                onClick={nextImage}
                aria-label="Next Image"
                disabled={images.length <= 1}
              >
                ›
              </button>
            </div>

            <div className="dd-carousel-info">
              Image {currentImg + 1} of {images.length} &nbsp;|&nbsp; {title}
            </div>

            <div className="dd-carousel-thumbnails">
              {images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  className={`dd-carousel-thumb ${
                    idx === currentImg ? "active" : ""
                  }`}
                  onClick={() => setCurrentImg(idx)}
                  draggable={false}
                />
              ))}
            </div>
          </>
        ) : (
          <p>No photos available.</p>
        )}
      </section>

      {/* About */}
      <section
        ref={(el) => (sectionsRef.current.about = el)}
        id="about"
        className="dd-tab-section dd-about"
      >
        <h2>About the Place</h2>
        <p>
          {shortDescription ||
            `Explore the beauty and culture of ${title} on this amazing tour.`}
        </p>
      </section>

      {/* Detailed Itinerary */}
{hasValidItinerary && (
  <section
    className="dd-tab-section dd-itinerary"
    ref={(el) => (sectionsRef.current.itinerary = el)}
    id="itinerary"
  >
    <h2 className="itineraryhead">Package Itinerary</h2>
    <div className="dd-itinerary-container">
      {itinerary.map(
        ({ day, title, description }) =>
          (title?.trim() || description?.trim()) && (
            <div
              key={day}
              className="dd-itinerary-row"
              id={`day-row-${day}`}
              onMouseEnter={() => setHoveredDay(day)}
              onMouseLeave={() => setHoveredDay(null)}
              onClick={() => setSelectedDay(day)}
            >
              <div className="dd-day-timeline">
                <div
                  className={`dd-day-circle ${
                    hoveredDay === day || selectedDay === day ? "active" : ""
                  }`}
                >
                  <span className="day-label">Day</span>
                  <span className="day-number">{day}</span>
                </div>
              </div>

              <div className="dd-day-detail-item">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </div>
          )
      )}
    </div>
  </section>
)}






      {/* Departure Dates */}
  <section id="departureDates-wrapper">
  <section
    ref={(el) => (sectionsRef.current.departureDates = el)}
    id="departureDates"
    className="dd-tab-section"
  >
    <h2 className="departuredateshead">Departure Dates</h2>

    {/* Always render DayPicker */}
<DayPicker
  mode="single"
  onSelect={setSelectedDate}
  numberOfMonths={2}
  defaultMonth={monthToShow}  // <-- allows navigation
  fixedWeeks
  modifiers={{
    available: available,
    past: { before: today },
  }}
  modifiersClassNames={{
    available: "rdp-day_available",
    past: "rdp-day_past",
  }}
  disabled={(day) => {
    const d = new Date(day);
    d.setHours(0, 0, 0, 0);
    return d < today;
  }}
/>

    <p className="datenote">
      Dates are available on request.
    </p>
  </section>
</section>

    

      {/* Inclusions */}
{/* Policies */}
<div className="dd-incl-excl-container">
  <section
    ref={(el) => (sectionsRef.current.cancellation = el)}
    id="cancellation-policy"
    className="dd-tab-section dd-inclusions"
  >
    <h2>Cancellation Policy</h2>
    {policies.cancellation ? (
      <ul className="dd-list">
        {policies.cancellation
          .join(",") // join array to string if needed
          .split(",") // split by comma
          .map((point, idx) => (
            <li key={idx}>{point.trim()}</li>
          ))}
      </ul>
    ) : (
      <p>No cancellation policy provided.</p>
    )}
  </section>

  <section
    ref={(el) => (sectionsRef.current.payment = el)}
    id="payment-policy"
    className="dd-tab-section dd-exclusions"
  >
    <h2>Payment Policy</h2>
    {policies.payment ? (
      <ul className="dd-list">
        {policies.payment
          .join(",")
          .split(",")
          .map((point, idx) => (
            <li key={idx}>{point.trim()}</li>
          ))}
      </ul>
    ) : (
      <p>No payment policy provided.</p>
    )}
  </section>
</div>





      {/* Policies */}
<div className="dd-incl-excl-container">
  {/* Inclusions */}
  <section
    ref={(el) => (sectionsRef.current.inclusions = el)}
    id="inclusions"
    className="dd-tab-section dd-inclusions"
  >
    <h2>Inclusions</h2>
    {inclusions && inclusions.length > 0 ? (
      <ul className="dd-list">
        {inclusions.map((point, idx) => (
          <li key={idx}>{point}</li>
        ))}
      </ul>
    ) : (
      <p>No inclusions provided.</p>
    )}
  </section>

  {/* Exclusions / Policies */}
  <section
    ref={(el) => (sectionsRef.current.exclusions = el)}
    id="exclusions"
    className="dd-tab-section dd-exclusions"
  >
    <h2>Exclusions</h2>
    {exclusions && exclusions.length > 0 ? (
      <ul className="dd-list">
        {exclusions.map((point, idx) => (
          <li key={idx}>{point}</li>
        ))}
      </ul>
    ) : (
      <p>No exclusions provided.</p>
    )}
  </section>
</div>


<section
  ref={(el) => (sectionsRef.current.termsConditions = el)}
  id="terms-conditions"
  className="dd-tab-section"
  style={{ marginTop: '1rem' }} // Add spacing from above container
>
  <h2>Terms & Conditions</h2>
  {termsConditions && termsConditions.length > 0 ? (
    <ul className="dd-list">
      {termsConditions.map((term, idx) => (
        <li key={idx}>{term}</li>
      ))}
    </ul>
  ) : (
    <p>No terms & conditions provided.</p>
  )}
</section>
{/* Hotels */}
{hasValidHotels && (
  <section
    ref={(el) => (sectionsRef.current.hotels = el)}
    id="hotels"
    className="dd-tab-section hotels-section"
  >
    <h2 className="hotelheadd">Hotels</h2>

    <div className="hotels-list">
      {hotels.map(
        (hotel) =>
          (hotel.name?.trim() || hotel.city?.trim() || hotel.rating || hotel.nights) && (
            <div key={hotel._id} className="hotel-card">
              <h3 className="hotel-name">{hotel.name}</h3>

              <ul className="hotel-details">
                <li><span>City:</span> {hotel.city}</li>
                <li>
                  <span>Rating:</span>{" "}
                  <div className="hotel-stars">
                    {Array.from({ length: hotel.rating }, (_, i) => (
                      <FaStar key={i} className="star-icon" />
                    ))}
                  </div>
                </li>
                <li><span>Nights:</span> {hotel.nights}</li>
              </ul>
            </div>
          )
      )}
    </div>
  </section>
)}






<section
  ref={(el) => (sectionsRef.current.activities = el)}
  id="activities"
  className="dd-tab-section destactivities-section"
>
  <h2 className="activitieshead">Things to Do</h2>
  <div className="activities-list">
    {activities.map((activity, index) => (
      <div key={index} className="activity-row">
        <div className="activity-image-container">
          <img
            src={activity.images[0]}
            alt={activity.name}
            className="activity-image"
            loading="lazy"
          />
        </div>

       <div className="activity-info">
  <h3 className="activity-title">{activity.name}</h3>

  {(activity.shortDescription || activity.description) && (
    <p className="activity-desc">
      {activity.shortDescription || activity.description}
    </p>
  )}

  {activity.duration && (
    <p className="activity-detail">
      <strong>Duration:</strong> {activity.duration}
    </p>
  )}
  {activity.location && (
    <p className="activity-detail">
      <strong>Location:</strong> {activity.location}
    </p>
  )}
  {activity.price && (
    <p className="activity-detail">
      <strong>Price:</strong> {activity.price}
    </p>
  )}
  {activity.included && activity.included.length > 0 && (
    <div className="activity-included">
      <strong>Included:</strong>
      <ul>
        {activity.included.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  )}
</div>

      </div>
    ))}
  </div>
</section>





{relatedDestinations.length > 0 && (
  <section
    id="related-packages-wrapper"
    style={{
      backgroundColor: "#f5f5f5",
      width: "100vw",
      position: "relative",
      left: "50%",
      right: "50%",
      marginLeft: "-50vw",
      marginRight: "-50vw",
      padding: "2rem 0",
    }}
  >
    <section
      id="related-packages"
      className="dd-tab-section related-packages-section"
      style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 1rem", marginTop: "2rem" }}
    >
      <h2 className="relatedpackagehead">People who viewed this package also explored</h2>
      <div className="related-packages-list">
        {relatedDestinations.map((dest) => (
      <Link
  key={dest._id}
  to={`/destination/${dest.title
    ?.toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
  }`}
  className="related-package-card"
>

            <div className="related-package-image-container">
              <img
                src={dest.thumbnail}
                alt={dest.title}
                className="related-package-image"
                loading="lazy"
              />
              <div className="related-package-overlay">
                <span>{dest.title}</span>
                <span>INR {dest.price}/-</span>
              </div>
            </div>
            <div className="related-package-info">
              <h3>{dest.title}</h3>
              <p className="related-package-price">Starting from INR {dest.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  </section>
)}




    </div>
  );
};

export default Destinationdetail;
