import React, { useEffect, useState } from "react";
import axios from "axios";
import Adminsidebar from "./Adminsidebar";
import { Adminnav } from "./Adminnav";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import "./Admindashboard.css";
import "./Adminpackages.css";

export default function Adminflights() {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const API = process.env.REACT_APP_APIURL;

  const defaultServices = [
    { type: "Classic", price: "", features: [] },
    { type: "Value", price: "", features: [] },
    { type: "Flex", price: "", features: [] },
  ];

  const [flightData, setFlightData] = useState({
    flightNumber: "",
    airline: "",
    logo: null,
    departure: { iataCode: "", time: "" },
    arrival: { iataCode: "", time: "" },
    duration: "",
    services: defaultServices,
  });

  const [logoFile, setLogoFile] = useState(null);
  const [existingLogoURL, setExistingLogoURL] = useState("");
    const [loading, setLoading] = useState(false);

  // Fetch flight details for update
  useEffect(() => {
    if (id) {
      const fetchFlight = async () => {
        try {
          const res = await axios.get(`${API}/api/flight/${id}`);
          const data = res.data.flight;
          setFlightData({
            flightNumber: data.flightNumber,
            airline: data.airline,
            departure: data.departure,
            arrival: data.arrival,
            duration: data.duration,
            services: data.services.length > 0 ? data.services : defaultServices,
          });
          setExistingLogoURL(data.logo || "");
        } catch (err) {
          console.error(err);
          toast.error("Failed to load flight data");
        }
      };
      fetchFlight();
    }
  }, [id, API]);

  // Handlers
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFlightData({ ...flightData, [name]: value });
  };

  const handleNestedChange = (field, key, value) => {
    setFlightData({
      ...flightData,
      [field]: { ...flightData[field], [key]: value },
    });
  };

  const handleServiceChange = (index, key, value) => {
    const updated = [...flightData.services];
    updated[index][key] = key === "features" ? value.split(",").map(f => f.trim()) : value;
    setFlightData({ ...flightData, services: updated });
  };

  const addService = () => {
    setFlightData({
      ...flightData,
      services: [...flightData.services, { type: "", price: "", features: [] }],
    });
  };

  const removeService = (index) => {
    const updated = [...flightData.services];
    updated.splice(index, 1);
    setFlightData({ ...flightData, services: updated });
  };

  const handleLogoFile = (e) => setLogoFile(e.target.files[0]);

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
     setLoading(true);
    try {
      const formData = new FormData();
      Object.keys(flightData).forEach((key) => {
        if (key === "logo") return;
        const value = flightData[key];
        formData.append(key, typeof value === "object" ? JSON.stringify(value) : value);
      });

      if (logoFile) formData.append("logo", logoFile);
      else if (existingLogoURL) formData.append("existingLogo", existingLogoURL);

      const res = id
        ? await axios.put(`${API}/api/flight/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } })
        : await axios.post(`${API}/api/flights`, formData, { headers: { "Content-Type": "multipart/form-data" } });

      if (res.data.success) {
        toast.success(id ? "Flight updated successfully" : "Flight added successfully");
        navigate("/adminflightupdate");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error occurred while saving flight");
    }
    finally {
      setLoading(false); // ✅ Stop loading
    }
  };
  useEffect(() => {
  if (!id) {
    setFlightData({
      flightNumber: "",
      airline: "",
      logo: null,
      departure: { iataCode: "", time: "" },
      arrival: { iataCode: "", time: "" },
      duration: "",
      services: defaultServices,
    });
    setLogoFile(null);
    setExistingLogoURL("");
  }
}, [id]);

  return (
    <div className="adashboard-container">
      <Adminsidebar />
      <div className="adashboard-main">
        <Adminnav />
        <div className="adashboard-content">
          <div className="package-form-card">
            <h2 className="package-form-title">{id ? "Update Flight" : "Add New Flight"}</h2>
            <form onSubmit={handleSubmit} className="package-form">
              
              {/* Flight Number */}
              <div className="form-group">
                <label>
                  Flight Number <span className="required-star">*</span>
                </label>
                <input type="text" name="flightNumber" value={flightData.flightNumber} onChange={handleChange} required />
              </div>

              {/* Airline */}
              <div className="form-group">
                <label>
                  Airline <span className="required-star">*</span>
                </label>
                <input type="text" name="airline" value={flightData.airline} onChange={handleChange} required />
              </div>

              {/* Logo */}
            {/* Logo */}
<div className="form-group">
  <label>
    Airline Logo <span className="required-star">*</span>
  </label>
  <input
    type="file"
    accept="image/*"
    onChange={handleLogoFile}
    required={!id && !logoFile} // required only when adding
    disabled={!!id} // disable when updating
  />
  {(logoFile || existingLogoURL) && (
    <div
      style={{
        display: "inline-block",
        position: "relative",
        marginTop: "10px",
        width: "120px",
        height: "120px",
      }}
    >
      <img
        src={logoFile ? URL.createObjectURL(logoFile) : existingLogoURL}
        alt="Logo Preview"
        style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "6px" }}
      />
      {logoFile && (
        <button
          type="button"
          onClick={() => setLogoFile(null)}
          style={{
            position: "absolute",
            top: "-8px",
            right: "-8px",
            background: "red",
            color: "#fff",
            border: "none",
            borderRadius: "50%",
            width: "24px",
            height: "24px",
            cursor: "pointer",
            fontSize: "16px",
            lineHeight: "20px",
          }}
        >
          ×
        </button>
      )}
    </div>
  )}
  {id && existingLogoURL && (
    <p style={{ color: "red", fontSize: "0.9rem", marginTop: "5px" }}>
      Logo cannot be updated here. Please use the logo management section.
    </p>
  )}
</div>


              {/* Departure */}
              <div className="form-group">
                <label>
                  Departure IATA <span className="required-star">*</span>
                </label>
                <input type="text" placeholder="IATA Code" value={flightData.departure.iataCode} onChange={e => handleNestedChange("departure", "iataCode", e.target.value)} required />
                <label>
                  Departure Time <span className="required-star">*</span>
                </label>
                <input type="time" value={flightData.departure.time} onChange={e => handleNestedChange("departure", "time", e.target.value)} required />
              </div>

              {/* Arrival */}
              <div className="form-group">
                <label>
                  Arrival IATA <span className="required-star">*</span>
                </label>
                <input type="text" placeholder="IATA Code" value={flightData.arrival.iataCode} onChange={e => handleNestedChange("arrival", "iataCode", e.target.value)} required />
                <label>
                  Arrival Time <span className="required-star">*</span>
                </label>
                <input type="time" value={flightData.arrival.time} onChange={e => handleNestedChange("arrival", "time", e.target.value)} required />
              </div>

              {/* Duration */}
              <div className="form-group">
                <label>
                  Duration <span className="required-star">*</span>
                </label>
                <input type="text" name="duration" value={flightData.duration} onChange={handleChange} required />
              </div>

              {/* Services */}
              <div className="form-group">
                <label>Services (Classic / Value / Flex)</label>
                {flightData.services.map((service, idx) => (
                  <div className="itinerary-group" key={idx}>
                    <input type="text" placeholder="Service Type" value={service.type} onChange={e => handleServiceChange(idx, "type", e.target.value)} required />
                    <input type="number" placeholder="Price" value={service.price} onChange={e => handleServiceChange(idx, "price", e.target.value)} required />
                    <input type="text" placeholder="Features (comma separated)" value={service.features.join(",")} onChange={e => handleServiceChange(idx, "features", e.target.value)} />
                    {idx > 0 && <button type="button" className="adminpackagebtn-cancel" onClick={() => removeService(idx)}>Remove</button>}
                  </div>
                ))}
                <button type="button" className="btn-add-day" onClick={addService}>+ Add Service</button>
              </div>

              <button type="submit" className="btn-submit" disabled={loading}>
                {loading
                  ? id
                    ? "Updating..."
                    : "Saving..."
                  : id
                  ? "Update Flight"
                  : "Save Flight"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
