import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import "./Destinations.css";
import Destinationcard from "./Destinationcard";
import { FaSearch, FaDollarSign, FaClock, FaSortAmountDown, FaRupeeSign, FaGlobe, FaPlane, FaMapMarkedAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";

const FilterBar = ({
  tempSearch, setTempSearch,
  tempPrice, setTempPrice,
  tempDuration, setTempDuration,
  tempSort, setTempSort,
  onSearch, onClear,
  availableDays, priceRangeOptions,
  searchActive
}) => {
  return (
    <div className="viator-style-filter-bar">
      <div className="input-icon-wrapper">
        <FaSearch className="input-icon" />
        <input
          type="text"
          placeholder="Search destination..."
          value={tempSearch}
          onChange={(e) => setTempSearch(e.target.value)}
          className="filter-input"
        />
      </div>

      <div className="input-icon-wrapper">
        <FaRupeeSign className="input-icon" />
        <select
          value={tempPrice}
          onChange={(e) => setTempPrice(e.target.value)}
          className="filter-select"
        >
          <option value="">All Prices</option>
          <option value={`${priceRangeOptions.min}-${Math.floor(priceRangeOptions.max/3)}`}>
            Under INR {Math.floor(priceRangeOptions.max/3).toLocaleString("en-IN")}/-
          </option>
          <option value={`${Math.floor(priceRangeOptions.max/3)+1}-${Math.floor(priceRangeOptions.max/2)}`}>
            INR {(Math.floor(priceRangeOptions.max/3)+1).toLocaleString("en-IN")}/- - INR {Math.floor(priceRangeOptions.max/2).toLocaleString("en-IN")}/-
          </option>
          <option value={`${Math.floor(priceRangeOptions.max/2)+1}-${priceRangeOptions.max}`}>
            INR {(Math.floor(priceRangeOptions.max/2)+1).toLocaleString("en-IN")}/- - INR {priceRangeOptions.max.toLocaleString("en-IN")}/-
          </option>
          <option value={`${priceRangeOptions.max}+`}>
            Above INR {priceRangeOptions.max.toLocaleString("en-IN")}/-
          </option>
        </select>
      </div>

      <div className="input-icon-wrapper">
        <FaClock className="input-icon" />
        <select
          value={tempDuration}
          onChange={(e) => setTempDuration(e.target.value)}
          className="filter-select"
        >
          <option value="">Any Duration</option>
          {availableDays.map(day => (
            <option key={day} value={day}>{day} Days</option>
          ))}
        </select>
      </div>

      <div className="input-icon-wrapper">
        <FaSortAmountDown className="input-icon" />
        <select
          value={tempSort}
          onChange={(e) => setTempSort(e.target.value)}
          className="filter-select"
        >
          <option value="">Sort By</option>
          <option value="priceLow">Price: Low to High</option>
          <option value="priceHigh">Price: High to Low</option>
        </select>
      </div>

      <button className="filter-btn" onClick={searchActive ? onClear : onSearch}>
        {searchActive ? "Clear" : "Search"}
      </button>
    </div>
  );
};

const Destinations = () => {
  const [destinations, setDestinations] = useState([]);
  const [popupImage, setPopupImage] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [tripDuration, setTripDuration] = useState("");
  const [sortOption, setSortOption] = useState("");

  const [tempSearch, setTempSearch] = useState("");
  const [tempPrice, setTempPrice] = useState("");
  const [tempDuration, setTempDuration] = useState("");
  const [tempSort, setTempSort] = useState("");

  const [loading, setLoading] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [availableDays, setAvailableDays] = useState([]);
  const [priceRangeOptions, setPriceRangeOptions] = useState({ min: 0, max: 0 });

  const itemsPerPage = 24;
  const API = process.env.REACT_APP_APIURL;

  const parsePrice = (price) => Number(price?.toString().replace(/[^0-9.-]+/g, "")) || 0;
  const parseDays = (days) => Number(days?.toString().split(" ")[0]) || 0;

  const handleSearch = () => {
    setSearchTerm(tempSearch);
    setPriceRange(tempPrice);
    setTripDuration(tempDuration);
    setSortOption(tempSort);
    setCurrentPage(1);
    setSearchActive(true);
  };

  
  const handleClear = () => {
    setTempSearch("");
    setTempPrice("");
    setTempDuration("");
    setTempSort("");
    setSearchTerm("");
    setPriceRange("");
    setTripDuration("");
    setSortOption("");
    setCurrentPage(1);
    setSearchActive(false);
  };

  const createSlug = (title) => {
  return title
    ?.toLowerCase()
    .replace(/[^a-z0-9]+/g, "-") // replace non-alphanumeric with dashes
    .replace(/(^-|-$)/g, ""); // trim starting/ending dashes
};
  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API}/api/admin/packages`);
        const data = res.data.map(pkg => ({
          id: pkg._id,
          title: pkg.title || "No Title",
          thumbnail: pkg.thumbnail || "/images/placeholder.jpg",
          price: pkg.price || 0,
          days: pkg.days || "0 Days",
          ratingCount: pkg.ratingCount || 0,
          rating: pkg.rating || 5,
          numericPrice: parsePrice(pkg.price),
          numericDays: parseDays(pkg.days)
        }));
        setDestinations(data);

        const uniqueDays = [...new Set(data.map(pkg => pkg.numericDays))].sort((a, b) => a - b);
        setAvailableDays(uniqueDays);

        const prices = data.map(pkg => pkg.numericPrice);
        setPriceRangeOptions({ min: Math.min(...prices), max: Math.max(...prices) });
      } catch (err) {
        console.error(err);
        alert("Failed to fetch destinations");
      } finally {
        setLoading(false);
      }
    };
    fetchDestinations();
  }, [API]);

const filteredDestinations = useMemo(() => {
  return destinations.filter(dest => {
    // Search filter (only apply if searchTerm is set)
    const matchesSearch = searchTerm ? dest.title.toLowerCase().includes(searchTerm.toLowerCase()) : true;

    // Price filter (only apply if priceRange is set)
    let matchesPrice = true;
    if (priceRange) {
      if (priceRange.includes("+")) {
        matchesPrice = dest.numericPrice >= Number(priceRange.replace("+",""));
      } else {
        const [min, max] = priceRange.split("-").map(Number);
        matchesPrice = dest.numericPrice >= min && dest.numericPrice <= max;
      }
    }

    // Duration filter (only apply if tripDuration is set)
    const matchesDuration = tripDuration ? dest.numericDays === Number(tripDuration) : true;

    // ✅ Include the destination if it matches all active filters
    return matchesSearch && matchesPrice && matchesDuration;
  }).sort((a, b) => {
    if (sortOption === "priceLow") return a.numericPrice - b.numericPrice;
    if (sortOption === "priceHigh") return b.numericPrice - a.numericPrice;
    return 0;
  });
}, [destinations, searchTerm, priceRange, tripDuration, sortOption]);


  const totalPages = Math.ceil(filteredDestinations.length / itemsPerPage);
  const startIndex = (currentPage-1) * itemsPerPage;
  const currentDestinations = filteredDestinations.slice(startIndex, startIndex+itemsPerPage);

  const handlePageChange = (pageNum) => {
    if(pageNum<1||pageNum>totalPages) return;
    setCurrentPage(pageNum);
    window.scrollTo({ top:0, behavior:"smooth" });
  };

  const renderPageNumbers = () => Array.from({length: totalPages}, (_,i)=>
    <button key={i+1} className={`pagination-btn ${currentPage===i+1?"active":""}`} onClick={()=>handlePageChange(i+1)}>{i+1}</button>
  );
  const DestinationCardSkeleton = () => {
  return (
    <div className="col-md-6 col-lg-3 mb-4">
      <div className="destination-card skeleton-card">
        <div className="skeleton-thumbnail"></div>
        <div className="skeleton-text skeleton-title"></div>
        <div className="skeleton-text skeleton-days"></div>
        <div className="skeleton-text skeleton-price"></div>
      </div>
    </div>
  );
};


  return (
    <>
     <Helmet>
        <title>Explore Dubai & Luxury Travel Packages | Dreamznmiiles</title>
        <meta
          name="description"
          content="Discover curated travel destinations with Dreamz N Miiles. Explore Dubai tour packages, holiday trips, luxury tours, and personalized travel experiences. Find your perfect adventure today."
        />
        <meta
          name="keywords"
          content="Dreamz N Miiles, Dubai tour packages, luxury travel packages, holiday trips, Dubai travel deals, adventure tours, sightseeing tours, travel packages India, tour operators Dubai"
        />
      </Helmet>

      <div className="destinations-banner">
        <img src="/images/uaebanner.jpg" alt="Destinations Banner" className="destinations-banner-img"/>
        <div className="destinations-banner-overlay">
          <h1>Discover Your Next Adventure</h1>
          <p>Explore our curated selection of world-class destinations</p>
        </div>
      </div>

      <nav className="breadcrumb-container" aria-label="breadcrumb" style={{ maxWidth:'1200px', margin:'20px auto', padding:'0 24px'}}>
        <ol className="breadcrumb-list" style={{ display:'flex', gap:'6px', listStyle:'none', fontSize:'0.95rem', color:'#555'}}>
          <li><Link to="/" style={{color:'#153245', textDecoration:'none'}}>Home</Link><span style={{margin:'0 6px'}}>›</span></li>
          <li aria-current="page" style={{color:'#111', fontWeight:'600'}}>Destinations</li>
        </ol>
      </nav>

      <section className="destinations-section">
        <div className="destinations-container">
       <div className="destinations-heading" style={{ textAlign: "center" }}>
  <h2 style={{ 
    display: 'inline-flex', 
    alignItems: 'center', 
    gap: '10px', 
    color:'#000',
    justifyContent: 'center'
  }}>
    All Travel Destinations
  </h2>
  <p>Explore handpicked luxury tours and unforgettable experiences designed just for you.</p>
</div>


          <FilterBar
            tempSearch={tempSearch} setTempSearch={setTempSearch}
            tempPrice={tempPrice} setTempPrice={setTempPrice}
            tempDuration={tempDuration} setTempDuration={setTempDuration}
            tempSort={tempSort} setTempSort={setTempSort}
            onSearch={handleSearch}
            onClear={handleClear}
            availableDays={availableDays}
            priceRangeOptions={priceRangeOptions}
            searchActive={searchActive}
          />

{loading ? (
  <div className="row gx-4 gy-4" style={{ marginTop: "24px" }}>
    {Array.from({ length: 8 }).map((_, idx) => (
      <DestinationCardSkeleton key={idx} />
    ))}
  </div>
) : (
  <>
    {currentDestinations.length > 0 ? (
      <div className="row" style={{ marginTop: "24px" }}>
        {currentDestinations.map((dest, idx) => (
          <div className="col-md-6 col-lg-3 mb-4" key={idx}>
            <Destinationcard
              {...dest}
              slug={createSlug(dest.title)}
              onImageClick={(img) => setPopupImage(img)}
            />
          </div>
        ))}
      </div>
    ) : (
      <div style={{ textAlign: "center", marginTop: "50px", marginBottom:'50px', fontSize:"1rem", color:"#666" }}>
        No Packages Found
      </div>
    )}
  </>
)}



          {totalPages>1 && (
            <div className="pagination-container" style={{textAlign:'center', marginTop:30}}>
              <button className="pagination-btn" onClick={()=>handlePageChange(currentPage-1)} disabled={currentPage===1}>‹</button>
              {renderPageNumbers()}
              <button className="pagination-btn" onClick={()=>handlePageChange(currentPage+1)} disabled={currentPage===totalPages}>›</button>
            </div>
          )}

          {popupImage && (
            <div className="destinations-popup-overlay" onClick={()=>setPopupImage(null)}>
              <div className="destinations-popup-content" onClick={e=>e.stopPropagation()}>
                <button className="destinations-popup-close" onClick={()=>setPopupImage(null)}>&times;</button>
                <img src={popupImage} alt="Popup" className="destinations-popup-img"/>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Destinations;
