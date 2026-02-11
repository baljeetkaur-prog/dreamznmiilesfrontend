import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import "./Hotels.css";
import { Link } from "react-router-dom";
import { FaSearch, FaRupeeSign, FaMapMarkerAlt, FaStar } from "react-icons/fa";

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [popupImage, setPopupImage] = useState(null);
  const [loading, setLoading] = useState(true);

  // Temporary filter inputs
  const [tempSearch, setTempSearch] = useState("");
  const [tempPrice, setTempPrice] = useState("");
  const [tempLocation, setTempLocation] = useState("");
  const [tempRating, setTempRating] = useState("");

  // Applied filters
  const [searchTerm, setSearchTerm] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  const [hotelLocation, setHotelLocation] = useState("");
  const [hotelRating, setHotelRating] = useState("");

  const [locations, setLocations] = useState([]);
  const [priceOptions, setPriceOptions] = useState([]);
  const [ratingOptions, setRatingOptions] = useState([5,4,3,2,1]);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 24;

  const [searchActive, setSearchActive] = useState(false);
  const API = process.env.REACT_APP_APIURL || "http://localhost:9000";

  // Fetch hotels
  useEffect(() => {
    const fetchHotels = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API}/api/admin/hotels`);
        setHotels(res.data);

        // Dynamic locations
        setLocations([...new Set(res.data.map(h => h.location))]);

        // Dynamic price options
        const prices = res.data.map(h => Number(h.price.replace(/[^0-9]/g, "")));
        const maxPrice = Math.max(...prices);
        setPriceOptions([
          `0-${Math.floor(maxPrice/4)}`,
          `${Math.floor(maxPrice/4)+1}-${Math.floor(maxPrice/2)}`,
          `${Math.floor(maxPrice/2)+1}-${Math.floor((3*maxPrice)/4)}`,
          `${Math.floor((3*maxPrice)/4)+1}+`
        ]);

        // Dynamic ratings
        const starNumbers = res.data.map(h => {
          const match = h.type?.match(/^(\d+)-Star/);
          return match ? parseInt(match[1]) : 0;
        });
        setRatingOptions([...new Set(starNumbers)].sort((a,b)=>b-a));

      } catch (err) {
        console.error("Failed to fetch hotels:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchHotels();
  }, [API]);

  // Search and Clear handlers
  const handleSearch = () => {
    setSearchTerm(tempSearch);
    setPriceFilter(tempPrice);
    setHotelLocation(tempLocation);
    setHotelRating(tempRating);
    setCurrentPage(1);
    setSearchActive(true);
  };

  const handleClear = () => {
    setTempSearch(""); setTempPrice(""); setTempLocation(""); setTempRating("");
    setSearchTerm(""); setPriceFilter(""); setHotelLocation(""); setHotelRating("");
    setCurrentPage(1);
    setSearchActive(false);
  };

  // Filter hotels
  const filteredHotels = useMemo(() => {
    return hotels.filter(hotel => {
      const matchesSearch = searchTerm ? hotel.title.toLowerCase().includes(searchTerm.toLowerCase()) : true;
      const hotelPrice = Number(hotel.price.replace(/[^0-9]/g, ""));
      let matchesPrice = true;
      if(priceFilter){
        if(priceFilter.includes("+")) matchesPrice = hotelPrice >= Number(priceFilter.replace("+",""));
        else {
          const [min,max] = priceFilter.split("-").map(Number);
          matchesPrice = hotelPrice >= min && hotelPrice <= max;
        }
      }
      const matchesLocation = hotelLocation ? hotel.location === hotelLocation : true;
      const hotelStars = hotel.type ? parseInt(hotel.type.match(/^(\d+)-Star/)[1]) : 0;
      const matchesRating = hotelRating ? hotelStars >= Number(hotelRating) : true;
      return matchesSearch && matchesPrice && matchesLocation && matchesRating;
    });
  }, [hotels, searchTerm, priceFilter, hotelLocation, hotelRating]);

  // Pagination
  const totalPages = Math.ceil(filteredHotels.length / itemsPerPage);
  const startIndex = (currentPage-1)*itemsPerPage;
  const currentHotels = filteredHotels.slice(startIndex, startIndex+itemsPerPage);

  const handlePageChange = (pageNum) => {
    if(pageNum<1 || pageNum>totalPages) return;
    setCurrentPage(pageNum);
    window.scrollTo({top:0, behavior:"smooth"});
  };

  const renderPageNumbers = () => Array.from({length: totalPages}, (_,i)=>(
    <button key={i+1} className={`pagination-btn ${currentPage===i+1?"active":""}`} onClick={()=>handlePageChange(i+1)}>{i+1}</button>
  ));

  const openImage = (imageUrl) => setPopupImage(imageUrl);
  const closeImage = () => setPopupImage(null);

  return (
    <div className="hotel-page-wrapper">
      {/* Banner */}
      <div className="destinations-banner">
        <img src="/images/hotelsbg.jpg" alt="Hotels Banner" className="destinations-banner-img" />
        <div className="destinations-banner-overlay">
          <h1>All Hotels</h1>
          <p>From 5-star hotels to gourmet restaurants, discover the finest places to stay and dine in Dubai.</p>
        </div>
      </div>

      <section className="hotel-list-section">
        <div className="hotel-list-header">
          <nav className="breadcrumb-nav" aria-label="breadcrumb" style={{ maxWidth: "1200px", margin: "20px auto", padding: "0", fontFamily: "'Poppins', sans-serif" }}>
            <ol className="breadcrumb-list" style={{ display: "flex", gap: "6px", listStyle: "none", fontSize: "0.95rem", color: "#555", padding: 0, margin: 0 }}>
              <li>
                <a href="/" style={{ color: "#153245", textDecoration: "none", fontWeight: 500 }}>Home</a>
                <span style={{ margin: "0 6px", userSelect: "none", color: "#999" }}>›</span>
              </li>
              <li aria-current="page" style={{ color: "#111", fontWeight: 600 }}>Hotels & Restaurants</li>
            </ol>
          </nav>
          <h1>All Hotels</h1>
          <p>Relax in luxury hotels and savor authentic flavors at the best restaurants handpicked for you.</p>
        </div>

        <div className="hotel-list-container">
          {/* Filter Sidebar */}
          <aside className="viator-style-filter-bar">
            <div className="input-icon-wrapper">
              <FaSearch className="input-icon"/>
              <input
                type="text"
                placeholder="Search hotels..."
                value={tempSearch}
                onChange={(e)=>setTempSearch(e.target.value)}
                className="filter-input"
              />
            </div>

            <div className="input-icon-wrapper">
              <FaRupeeSign className="input-icon"/>
              <select value={tempPrice} onChange={(e)=>setTempPrice(e.target.value)} className="filter-select">
                <option value="">All Prices</option>
                {priceOptions.map((p,i)=>(
                  <option key={i} value={p}>
                    {p.includes("+") ? `Above ₹${p.replace("+","")}` : `₹${p.split("-")[0]} - ₹${p.split("-")[1]}`}
                  </option>
                ))}
              </select>
            </div>

            <div className="input-icon-wrapper">
              <FaMapMarkerAlt className="input-icon"/>
              <select value={tempLocation} onChange={(e)=>setTempLocation(e.target.value)} className="filter-select">
                <option value="">All Locations</option>
                {locations.map((loc,i)=><option key={i} value={loc}>{loc}</option>)}
              </select>
            </div>

            <div className="input-icon-wrapper">
              <FaStar className="input-icon"/>
              <select value={tempRating} onChange={(e)=>setTempRating(e.target.value)} className="filter-select">
                <option value="">All Ratings</option>
                {ratingOptions.map((r,i)=><option key={i} value={r}>{r} Stars & Up</option>)}
              </select>
            </div>

            <button className="filter-btn" onClick={searchActive ? handleClear : handleSearch}>
              {searchActive ? "Clear" : "Search"}
            </button>
          </aside>

         {loading ? (
  <div className="loader-container"><div className="loader"></div></div>
) : (
  <>
    {currentHotels.length > 0 ? (
      <div className="hotel-cards-grid">
        {currentHotels.map(hotel=>(
          <div key={hotel._id}>
            <Link to={`/hotels/${hotel._id}`} style={{ textDecoration:"none", color:"inherit" }}>
              <div className="project" style={{ cursor:"pointer" }}>
                <div className="img image-overlay-container">
                  <img src={hotel.images?.[0] || "/images/default-hotel.jpg"} alt={hotel.title} className="img-fluid"/>
                  <div className="image-overlay-title"><h3>{hotel.title}</h3></div>
                </div>
                <div className="text">
                  <h4 className="price">{hotel.price}</h4>
                  <span className="per-person">{hotel.perPerson} PER PERSON</span>
                  <h3>{hotel.title}</h3>
                  <div className="star d-flex clearfix">
                    <div className="mr-auto float-left">
                      {[...Array(5)].map((_,i)=><span key={i} style={{color:"#f5b301"}}>★</span>)}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    ) : (
      <div style={{textAlign:"center", marginTop:"50px", marginBottom:"50px", fontSize:"1rem", color:"#666"}}>
        No Hotels Found
      </div>
    )}
  </>
)}


          {/* Pagination */}
          {totalPages>1 && (
            <div className="hotels-pagination-container">
              <button className="hotels-pagination-btn" onClick={()=>handlePageChange(currentPage-1)} disabled={currentPage===1}>‹</button>
              {renderPageNumbers().map(btn=>React.cloneElement(btn,{className:btn.props.className.replace("pagination-btn","hotels-pagination-btn")}))}
              <button className="hotels-pagination-btn" onClick={()=>handlePageChange(currentPage+1)} disabled={currentPage===totalPages}>›</button>
            </div>
          )}

          {popupImage && (
            <div className="image-modal-overlay" onClick={closeImage}>
              <div className="image-modal-content" onClick={e=>e.stopPropagation()}>
                <img src={popupImage} alt="Popup"/>
                <button className="close-btn" onClick={closeImage}>&times;</button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Hotels;
