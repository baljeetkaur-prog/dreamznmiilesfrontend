import React, { useEffect, useState } from "react";
import axios from "axios";
import Adminsidebar from "./Adminsidebar";
import { Adminnav } from "./Adminnav";
import { toast } from "react-toastify";
import "./Admindashboard.css";
import "./Adminpackages.css";
import { useParams } from "react-router-dom";

export default function Adminhotels() {
  const [hotelData, setHotelData] = useState({
    title: "",
    images: [],
    price: "",
    perPerson: "",
    location: "",
    reviews: "",
    overview: "",
    popularAmenities: "",
    highlights: "",
    type: "",
    roomType: ""
  });

  const [imageFiles, setImageFiles] = useState([]);
  const [existingImageURLs, setExistingImageURLs] = useState([]);
  const { id } = useParams();
  const API = process.env.REACT_APP_APIURL;
  const fileInputRef = React.useRef(null);
  const [showUpdateNote, setShowUpdateNote] = useState(!!id);
const [loading, setLoading] = useState(false);
  // Generic handler for text inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setHotelData({ ...hotelData, [name]: value });
  };

  // Handler for comma-separated fields
  const handleCommaFieldChange = (field, value) => {
    setHotelData({ ...hotelData, [field]: value });
  };

  // Form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
      setLoading(true); 
    try {
      const formData = new FormData();

      // Append regular fields
   Object.keys(hotelData).forEach((key) => {
  if (key === "images") return;

  let value = hotelData[key];

  // Skip completely if the field is empty
  if (value === "" || value === null || value === undefined) {
    return; 
  }

  // Convert comma-separated fields into arrays
  if (["highlights", "popularAmenities"].includes(key)) {
    value = value
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item);
  }

  // Append to FormData
  if (Array.isArray(value) || typeof value === "object") {
    formData.append(key, JSON.stringify(value));
  } else {
    formData.append(key, value);
  }
});


      // Append new images
      imageFiles.forEach((file) => formData.append("images", file));

      // Append remaining existing images
      if (existingImageURLs.length > 0) {
        formData.append("existingImages", JSON.stringify(existingImageURLs));
      }

      const res = id
        ? await axios.put(`${API}/api/admin/hotels/${id}`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
          })
        : await axios.post(`${API}/api/admin/hotels`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });

      if (res.data.success) {
        toast.success(id ? "Hotel updated successfully" : "Hotel added successfully");
        setHotelData({
          title: "",
          images: [],
          price: "",
          perPerson: "",
          location: "",
          reviews: "",
          overview: "",
          popularAmenities: "",
          highlights: "",
          type: "",
          roomType: ""
        });
        setImageFiles([]);
        setExistingImageURLs([]);
        if (fileInputRef.current) {
  fileInputRef.current.value = "";
  setShowUpdateNote(false);
  
}
      }
    } catch (err) {
      console.error(err);
      toast.error("Error saving hotel");
    }
    finally {
      setLoading(false); 
    }
  };

  // Fetch hotel data if editing
useEffect(() => {
  if (id) {
    const fetchHotel = async () => {
      try {
        const res = await axios.get(`${API}/api/admin/hotels/${id}`);
        const data = res.data;

        setHotelData({
          ...data,
          highlights: Array.isArray(data.highlights) ? data.highlights.join(", ") : "",
          popularAmenities: Array.isArray(data.popularAmenities) ? data.popularAmenities.join(", ") : ""
        });

        setExistingImageURLs(data.images || []);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load hotel");
      }
    };

    fetchHotel();
  } else {
    // 👇 Reset form when going to "Add Hotel"
    setHotelData({
      title: "",
      images: [],
      price: "",
      perPerson: "",
      location: "",
      reviews: "",
      overview: "",
      popularAmenities: "",
      highlights: "",
      type: "",
      roomType: ""
    });
    setImageFiles([]);
    setExistingImageURLs([]);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }
}, [id]);


  return (
    <div className="adashboard-container">
      <Adminsidebar />
      <div className="adashboard-main">
        <Adminnav />
        <div className="adashboard-content">
          <div className="package-form-card">
            <h2 className="package-form-title">{id ? "Update Hotel" : "Add New Hotel"}</h2>
            <form onSubmit={handleSubmit} className="package-form">

              {/* Title */}
           <div className="form-group">
  <label>
    Title <span className="required-star">*</span>
  </label>
  <input
    type="text"
    name="title"
    placeholder="Hotel Name"
    value={hotelData.title}
    onChange={handleChange}
    required
  />
</div>

              {/* Price */}
           <div className="form-group">
  <label>
    Price <span className="required-star">*</span>
  </label>
  <input
    type="text"
    name="price"
    value={hotelData.price}
    onChange={handleChange}
    required
  />
</div>

              {/* Per Person */}
              <div className="form-group">
                <label>Per Person</label>
                <input type="text" name="perPerson" value={hotelData.perPerson} onChange={handleChange} />
              </div>

              {/* Location */}
        <div className="form-group">
  <label>
    Location <span className="required-star">*</span>
  </label>
  <input
    type="text"
    name="location"
    value={hotelData.location}
    onChange={handleChange}
    required
  />
</div>

              {/* Reviews */}
              <div className="form-group">
                <label>Reviews</label>
                <input type="number" name="reviews" value={hotelData.reviews} onChange={handleChange} />
              </div>

              {/* Overview */}
           <div className="form-group">
  <label>
    Overview <span className="required-star">*</span>
  </label>
  <textarea
    name="overview"
    value={hotelData.overview}
    onChange={handleChange}
    required
  ></textarea>
</div>

              {/* Type */}
            <div className="form-group">
  <label>
    Type <span className="required-star">*</span>
  </label>
  <input
    type="text"
    name="type"
    value={hotelData.type}
    onChange={handleChange}
    required
  />
</div>

              {/* Room Type */}
           <div className="form-group">
  <label>
    Room Type <span className="required-star">*</span>
  </label>
  <input
    type="text"
    name="roomType"
    value={hotelData.roomType}
    onChange={handleChange}
    required
  />
</div>

              {/* Highlights */}
              <div className="form-group">
                <label>Highlights (comma separated)</label>
                <input
                  type="text"
                  value={hotelData.highlights}
                  onChange={e => handleCommaFieldChange("highlights", e.target.value)}
                />
              </div>

              {/* Popular Amenities */}
              <div className="form-group">
                <label>Popular Amenities (comma separated)</label>
                <input
                  type="text"
                  value={hotelData.popularAmenities}
                  onChange={e => handleCommaFieldChange("popularAmenities", e.target.value)}
                />
              </div>

              {/* Images */}
             {/* Images */}
<div className="form-group">
  <label>
    Hotel Images 
    {!id && <span className="required-star">*</span>}
  </label>

<input
  type="file"
  multiple
  accept="image/*"
  ref={fileInputRef}
  onChange={(e) => {
    const newFiles = Array.from(e.target.files);
    setImageFiles((prev) => [...prev, ...newFiles]);
    e.target.value = ""; // ✅ allow re-selecting same file
  }}
  disabled={!!id}
  required={!id && imageFiles.length === 0} // ✅ only required if adding & no file selected yet
/>






{id && showUpdateNote && (
  <p style={{ color: "red", fontSize: "0.9rem", marginTop: "5px" }}>
    Images cannot be updated here. Please use the image management section.
  </p>
)}


  {/* Existing images (still visible with remove option if needed) */}
  {existingImageURLs.length > 0 && (
    <div className="selected-files">
      {existingImageURLs.map((url, idx) => (
        <div
          key={idx}
          style={{
            display: "inline-block",
            position: "relative",
            marginRight: "10px"
          }}
        >
          <img
            src={url}
            alt={`Existing ${idx}`}
            style={{ width: "100px", height: "100px", objectFit: "cover" }}
          />
        </div>
      ))}
    </div>
  )}

  {/* Newly selected images only shown when adding */}
  {!id && imageFiles.length > 0 && (
    <div className="selected-files">
      {imageFiles.map((file, idx) => (
        <div
          key={idx}
          style={{
            display: "inline-block",
            position: "relative",
            marginRight: "10px"
          }}
        >
          <img
            src={URL.createObjectURL(file)}
            alt={`Hotel ${idx}`}
            style={{ width: "100px", height: "100px", objectFit: "cover" }}
          />
          <button
            type="button"
            onClick={() =>
              setImageFiles(imageFiles.filter((_, i) => i !== idx))
            }
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              background: "red",
              color: "#fff",
              border: "none",
              borderRadius: "50%",
              width: "20px",
              height: "20px",
              cursor: "pointer"
            }}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )}
</div>


             <button 
  type="submit" 
  className="btn-submit" 
  disabled={loading}
>
  {loading 
    ? (id ? "Updating..." : "Saving...") 
    : (id ? "Update Hotel" : "Save Hotel")}
</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
