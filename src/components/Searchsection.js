import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Searchsection.css";

const SearchSection = ({ onSearch, onClear }) => {
  const [searchInput, setSearchInput] = useState("");
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState("");
  const [selectedDays, setSelectedDays] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const [daysOptions, setDaysOptions] = useState([]);
  const [priceRanges, setPriceRanges] = useState([]);

  const API = process.env.REACT_APP_APIURL;

  // Fetch distinct days & price ranges from backend
useEffect(() => {
  const fetchFilters = async () => {
    try {
      const res = await axios.get(`${API}/api/admin/packages`);
      const packages = res.data;

      // Unique Days
      const uniqueDays = [
        ...new Set(packages.map((pkg) => pkg.days).filter(Boolean)),
      ];
      setDaysOptions(uniqueDays);

      // Price Ranges
      const prices = packages.map((pkg) => pkg.price).filter(Boolean).sort((a, b) => a - b);

      if (prices.length > 0) {
        const ranges = [];
        const numRanges = 4; // how many ranges you want (can tweak)
        const step = Math.ceil(prices.length / numRanges);

        for (let i = 0; i < prices.length; i += step) {
          const chunk = prices.slice(i, i + step);
          const min = Math.min(...chunk);
          const max = Math.max(...chunk);

          ranges.push({
            label: `INR ${min.toLocaleString("en-IN")} - ${max.toLocaleString("en-IN")}`,
            min,
            max,
          });
        }

        setPriceRanges(ranges);
      }
    } catch (err) {
      console.error("Failed to fetch filter data:", err);
    }
  };

  fetchFilters();
}, [API]);

  const handleSearch = async () => {
    try {
      let minPrice = "",
        maxPrice = "";
      if (selectedPrice) {
        [minPrice, maxPrice] = selectedPrice.split("-").map(Number);
      }

      const params = {
        title: selectedDestination ? selectedDestination.title : searchInput,
        minPrice,
        maxPrice,
        days: selectedDays,
      };

      const res = await axios.get(`${API}/api/packagesearch`, { params });
      if (onSearch) onSearch(res.data);

      setHasSearched(true);
    } catch (err) {
      console.error(err);
    }
  };

  const handleClear = async () => {
    setSearchInput("");
    setSelectedDestination(null);
    setSelectedPrice("");
    setSelectedDays("");
    setHasSearched(false);

    try {
      const res = await axios.get(`${API}/api/packagesearch`, { params: { title: "" } });
      if (onSearch) onSearch(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleButtonClick = (e) => {
    e.preventDefault();
    if (hasSearched) {
      handleClear();
    } else {
      handleSearch();
    }
  };

  return (
    <section className="search-overlay">
      <div className="search-overlay-container">
        <div className="search-wrap-1">
          <form className="headsearch-form" onSubmit={handleButtonClick}>
            <div className="form-row">
              {/* Destination */}
              <div className="form-group">
                <label>Destination</label>
                <div className="form-field">
                  <div className="icon">
                    <span className="ion-ios-search"></span>
                  </div>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search Package"
                    value={searchInput}
                    onChange={(e) => {
                      setSearchInput(e.target.value);
                      setSelectedDestination(null);
                    }}
                  />
                </div>
              </div>

              {/* Days */}
              <div className="form-group">
                <label>Days</label>
                <div className="form-field">
                  <div className="icon">
                    <span className="ion-ios-calendar"></span>
                  </div>
             <select className="form-control" value={selectedDays} onChange={(e) => setSelectedDays(e.target.value)} required>
  <option value="">Days</option>
  {daysOptions.map((day, idx) => (
    <option key={idx} value={day}>{day}</option>
  ))}
</select>
                </div>
              </div>

              {/* Price */}
              <div className="form-group">
                <label>Price Limit</label>
                <div className="form-field">
                  <div className="icon">
                    <span className="ion-ios-arrow-down"></span>
                  </div>
           <select className="form-control" value={selectedPrice} onChange={(e) => setSelectedPrice(e.target.value)} required>
  <option value="">Price</option>
  {priceRanges.map((range, idx) => (
    <option key={idx} value={`${range.min}-${range.max}`}>{range.label}</option>
  ))}
</select>
                </div>
              </div>

              <div className="form-group button-group">
                <button type="submit" className="searchbtn btn-primary w-100">
                  {hasSearched ? "Clear" : "Search"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default SearchSection;
