import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import "./Destinations.css"; // Reuse Destinations CSS
import Visacard from "./Visacard";
import { FaSearch, FaPassport, FaCalendarAlt, FaClock } from "react-icons/fa";

// FilterBar like Destinations style
const FilterBar = ({
  tempSearch, setTempSearch,
  tempVisaType, setTempVisaType,
  tempValidity, setTempValidity,
  onSearch, onClear,
  visaTypes, validityRanges,
  searchActive
}) => {
  return (
    <div className="viator-style-filter-bar">
      <div className="input-icon-wrapper">
        <FaSearch className="input-icon" />
        <input
          type="text"
          placeholder="Search visa..."
          value={tempSearch}
          onChange={(e) => setTempSearch(e.target.value)}
          className="filter-input"
        />
      </div>

      <div className="input-icon-wrapper">
        <FaPassport className="input-icon" />
        <select
          value={tempVisaType}
          onChange={(e) => setTempVisaType(e.target.value)}
          className="filter-select"
        >
          <option value="">All Visa Types</option>
          {visaTypes.map((vt, i) => <option key={i} value={vt}>{vt}</option>)}
        </select>
      </div>

      <div className="input-icon-wrapper">
        <FaCalendarAlt className="input-icon" />
        <select
          value={tempValidity}
          onChange={(e) => setTempValidity(e.target.value)}
          className="filter-select"
        >
          <option value="">All Validity</option>
          {validityRanges.map((v, i) => <option key={i} value={v}>{v} days</option>)}
        </select>
      </div>

      <button className="filter-btn" onClick={searchActive ? onClear : onSearch}>
        {searchActive ? "Clear" : "Search"}
      </button>
    </div>
  );
};

const Visa = () => {
  const [visas, setVisas] = useState([]);
  const [popupImage, setPopupImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const [tempSearch, setTempSearch] = useState("");
  const [tempVisaType, setTempVisaType] = useState("");
  const [tempValidity, setTempValidity] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [visaType, setVisaType] = useState("");
  const [validity, setValidity] = useState("");

  const [visaTypes, setVisaTypes] = useState([]);
  const [validityRanges, setValidityRanges] = useState([]);
  const [searchActive, setSearchActive] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const API = process.env.REACT_APP_APIURL;

  useEffect(() => {
    const fetchVisas = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API}/api/admin/visas`);
        const data = res.data.visas || [];
        setVisas(data);

        setVisaTypes([...new Set(data.map(v => v.visaType))]);
        setValidityRanges([...new Set(data.map(v => parseInt(v.validity.match(/\d+/)[0], 10)))].sort((a,b)=>a-b));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchVisas();
  }, [API]);

  const handleSearch = () => {
    setSearchTerm(tempSearch);
    setVisaType(tempVisaType);
    setValidity(tempValidity);
    setCurrentPage(1);
    setSearchActive(true);
  };

  const handleClear = () => {
    setTempSearch("");
    setTempVisaType("");
    setTempValidity("");
    setSearchTerm("");
    setVisaType("");
    setValidity("");
    setCurrentPage(1);
    setSearchActive(false);
  };

  const filteredVisas = useMemo(() => {
    return visas.filter(v => {
      const matchesSearch = !searchTerm || v.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = !visaType || v.visaType === visaType;
      const matchesValidity = !validity || parseInt(v.validity.match(/\d+/)[0],10) === Number(validity);
      return matchesSearch && matchesType && matchesValidity;
    });
  }, [visas, searchTerm, visaType, validity]);

  const totalPages = Math.ceil(filteredVisas.length / itemsPerPage);
  const currentVisas = filteredVisas.slice((currentPage-1)*itemsPerPage, currentPage*itemsPerPage);

  const handlePageChange = (pageNum) => {
    if(pageNum<1 || pageNum>totalPages) return;
    setCurrentPage(pageNum);
    window.scrollTo({ top:0, behavior:"smooth" });
  };

  return (
    <>
      <div className="destinations-banner">
        <img src="/images/visanew1.jpg" alt="Visa Banner" className="destinations-banner-img"/>
        <div className="destinations-banner-overlay">
          <h1>Discover Your Next Adventure</h1>
          <p>Explore our curated selection of visa packages</p>
        </div>
      </div>

      <nav className="breadcrumb-container" aria-label="breadcrumb" style={{ maxWidth:'1200px', margin:'20px auto', padding:'0 24px'}}>
        <ol className="breadcrumb-list" style={{ display:'flex', gap:'6px', listStyle:'none', fontSize:'0.95rem', color:'#555'}}>
          <li><a href="/" style={{color:'#153245', textDecoration:'none'}}>Home</a><span style={{margin:'0 6px'}}>›</span></li>
          <li aria-current="page" style={{color:'#111', fontWeight:'600'}}>Visa Packages</li>
        </ol>
      </nav>

      <section className="destinations-section">
        <div className="destinations-container">
          <div className="destinations-heading">
            <h2>All Tourist Visa Packages</h2>
            <p>Explore our curated selection of world-class destinations</p>
          </div>

          <FilterBar
            tempSearch={tempSearch} setTempSearch={setTempSearch}
            tempVisaType={tempVisaType} setTempVisaType={setTempVisaType}
            tempValidity={tempValidity} setTempValidity={setTempValidity}
            onSearch={handleSearch}
            onClear={handleClear}
            visaTypes={visaTypes}
            validityRanges={validityRanges}
            searchActive={searchActive}
          />

          {loading ? (
            <div className="loader-container"><div className="loader"></div></div>
          ) : (
            <>
              {currentVisas.length > 0 ? (
                <div className="row" style={{marginTop:'24px'}}>
                  {currentVisas.map((visa, idx) => (
                    <div className="col-md-6 col-lg-3 mb-4" key={idx}>
                      <Visacard
      id={visa._id}       // ✅ explicitly pass id
      name={visa.name}
      image={visa.image}
      visaType={visa.visaType}
      validity={visa.validity}
      processingTime={visa.processingTime}
      onImageClick={(img) => setPopupImage(img)}
    />
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{textAlign:"center", marginTop:"50px", marginBottom:'50px', fontSize:"1rem", color:"#666"}}>
                  No Visa Packages Found
                </div>
              )}
            </>
          )}

          {totalPages>1 && (
            <div className="pagination-container" style={{textAlign:'center', marginTop:30}}>
              <button className="pagination-btn" onClick={()=>handlePageChange(currentPage-1)} disabled={currentPage===1}>‹</button>
              {Array.from({length: totalPages}, (_,i)=>
                <button key={i+1} className={`pagination-btn ${currentPage===i+1?"active":""}`} onClick={()=>handlePageChange(i+1)}>{i+1}</button>
              )}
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

export default Visa;
