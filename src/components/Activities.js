import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Activities.css";
import { FaSearch, FaDollarSign, FaSortAmountDown, FaSuitcase, FaUsers, FaChild, FaHiking } from "react-icons/fa";
import { Link } from "react-router-dom";

const FilterBar = ({
  searchTerm, setSearchTerm,
  priceRange, setPriceRange,
  sortOption, setSortOption,
}) => (
  <div className="viator-style-filter-bar">
    <div className="input-icon-wrapper">
      <FaSearch className="input-icon" />
      <input
        type="text"
        placeholder="Search activity..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="filter-input"
      />
    </div>

    <div className="input-icon-wrapper">
      <FaDollarSign className="input-icon" />
      <select
        value={priceRange}
        onChange={(e) => setPriceRange(e.target.value)}
        className="filter-select"
      >
        <option value="">All Prices</option>
        <option value="0-500">Under $500</option>
        <option value="501-1000">$501 - $1000</option>
        <option value="1001-1500">$1001 - $1500</option>
        <option value="1500+">Above $1500</option>
      </select>
    </div>

    <div className="input-icon-wrapper">
      <FaSortAmountDown className="input-icon" />
      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
        className="filter-select"
      >
        <option value="">Sort By</option>
        <option value="priceLow">Price: Low to High</option>
        <option value="priceHigh">Price: High to Low</option>
      </select>
    </div>
  </div>
);

const Activities = () => {
  const [activities, setActivities] = useState([]);
  const [popupImage, setPopupImage] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [sortOption, setSortOption] = useState("");

  const API = process.env.REACT_APP_APIURL;
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 24;

  const parsePrice = (price) => Number(price?.toString().replace(/[^0-9.-]+/g, "")) || 0;

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const res = await axios.get(`${API}/api/admin/activities`);
        const data = res.data.map(act => ({
          id: act._id,
          title: act.title || "No Title",
          image: act.images?.[0] || "/images/placeholder.jpg",
          price: act.price || 0,
          type: act.type || "General",
          schedules: act.schedules || [],
        }));
        setActivities(data);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch activities");
      }
    };
    fetchActivities();
  }, [API]);

  const filteredActivities = activities
    .filter(act => {
      const price = parsePrice(act.price);

      let priceMatch = true;
      if (priceRange) {
        if (priceRange.includes("+")) priceMatch = price >= Number(priceRange.replace("+",""));
        else {
          const [min,max] = priceRange.split("-").map(Number);
          priceMatch = price >= min && price <= max;
        }
      }

      return (
        act.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
        priceMatch
      );
    })
    .sort((a,b) => {
      if (sortOption==="priceLow") return parsePrice(a.price)-parsePrice(b.price);
      if (sortOption==="priceHigh") return parsePrice(b.price)-parsePrice(a.price);
      return 0;
    });

  const totalPages = Math.ceil(filteredActivities.length / itemsPerPage);
  const startIndex = (currentPage-1) * itemsPerPage;
  const currentActivities = filteredActivities.slice(startIndex, startIndex+itemsPerPage);

  const handlePageChange = (pageNum) => {
    if(pageNum<1||pageNum>totalPages) return;
    setCurrentPage(pageNum);
    window.scrollTo({ top:0, behavior:"smooth" });
  };

  const renderPageNumbers = () => Array.from({length: totalPages}, (_,i)=>
    <button key={i+1} className={`pagination-btn ${currentPage===i+1?"active":""}`} onClick={()=>handlePageChange(i+1)}>{i+1}</button>
  );

  return (
    <>
      <div className="activities-banner">
        <img src="/images/activitiesbanner.jpg" alt="Activities Banner" className="activities-banner-img"/>
        <div className="activities-banner-overlay">
          <h1>Exciting Activities</h1>
          <p>Explore our hand-picked activities for unforgettable experiences</p>
        </div>
      </div>

      <nav className="breadcrumb-container" aria-label="breadcrumb" style={{ maxWidth:'1200px', margin:'20px auto', padding:'0 24px'}}>
        <ol className="breadcrumb-list" style={{ display:'flex', gap:'6px', listStyle:'none', fontSize:'0.95rem', color:'#555'}}>
          <li><a href="/" style={{color:'#0077b6', textDecoration:'none'}}>Home</a><span style={{margin:'0 6px'}}>›</span></li>
          <li aria-current="page" style={{color:'#111', fontWeight:'600'}}>Activities</li>
        </ol>
      </nav>

      <section className="activities-section">
        <div className="activities-container">
          <div className="activities-heading">
            <h2>All Activities</h2>
            <p>Choose from a variety of tours, events, and adventure activities</p>
          </div>

          <FilterBar
            searchTerm={searchTerm} setSearchTerm={setSearchTerm}
            priceRange={priceRange} setPriceRange={setPriceRange}
            sortOption={sortOption} setSortOption={setSortOption}
          />

        <div className="row" style={{marginTop:'24px'}}>
  {currentActivities.map((act) => (
    <div className="col-md-6 col-lg-3 mb-4" key={act.id}>
      <Link to={`/activities/${act.id}`} style={{ textDecoration: "none", color: "inherit" }}>
        <div className="activity-img-wrapper" style={{ cursor: "pointer" }}>
          <img src={act.image} alt={act.title} className="activity-img" />
          <div className="activity-badge">
            <span className="activity-icon">
              <FaHiking />
            </span>
            {act.title}
          </div>
        </div>

    <div className="activity-details">
  <div className="activity-type">{act.type}</div>
  <div className="activity-price">From {act.price}</div>
</div>
<div className="activity-rating">
  <span className="star">★</span>
  <span className="star">★</span>
  <span className="star">★</span>
  <span className="star">★</span>
  <span className="star">★</span>
</div>
      </Link>
    </div>
  ))}
</div>


          {totalPages>1 && (
            <div className="pagination-container" style={{textAlign:'center', marginTop:30}}>
              <button className="pagination-btn" onClick={()=>handlePageChange(currentPage-1)} disabled={currentPage===1}>‹</button>
              {renderPageNumbers()}
              <button className="pagination-btn" onClick={()=>handlePageChange(currentPage+1)} disabled={currentPage===totalPages}>›</button>
            </div>
          )}

          {popupImage && (
            <div className="activities-popup-overlay" onClick={()=>setPopupImage(null)}>
              <div className="activities-popup-content" onClick={e=>e.stopPropagation()}>
                <button className="activities-popup-close" onClick={()=>setPopupImage(null)}>&times;</button>
                <img src={popupImage} alt="Popup" className="activities-popup-img"/>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Activities;
