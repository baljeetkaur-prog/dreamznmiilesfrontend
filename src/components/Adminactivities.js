import React, { useEffect, useState } from "react";
import axios from "axios";
import Adminsidebar from "./Adminsidebar";
import { Adminnav } from "./Adminnav";
import { toast } from "react-toastify";
import "./Admindashboard.css";
import "./Adminpackages.css";
import { useParams } from "react-router-dom";

export default function Adminactivities() {
  const [activityData, setActivityData] = useState({
    title: "",
    type: "",
    description: "",
    schedules: "",
    price: "",
    location: "",
    highlights: ""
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
    setActivityData({ ...activityData, [name]: value });
  };

  // Handler for comma-separated fields
  const handleCommaFieldChange = (field, value) => {
    setActivityData({ ...activityData, [field]: value });
  };

  // Form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();

      // Append regular fields
      Object.keys(activityData).forEach((key) => {
        if (key === "images") return;

        let value = activityData[key];

        if (value === "" || value === null || value === undefined) return;

  if (["highlights", "schedules"].includes(key)) {
  value = value
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item);
}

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
        ? await axios.put(`${API}/api/admin/activities/${id}`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
          })
        : await axios.post(`${API}/api/admin/activities`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });

      if (res.data.success) {
        toast.success(id ? "Activity updated successfully" : "Activity added successfully");
        setActivityData({
          title: "",
          type: "",
          description: "",
          schedules: "",
          price: "",
          location: "",
          highlights: ""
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
      toast.error("Error saving activity");
    } finally {
      setLoading(false);
    }
  };

  // Fetch activity data if editing
  useEffect(() => {
    if (id) {
      const fetchActivity = async () => {
        try {
          const res = await axios.get(`${API}/api/admin/activities/${id}`);
          const data = res.data;

   setActivityData({
  ...data,
  highlights: Array.isArray(data.highlights) ? data.highlights.join(", ") : "",
  schedules: Array.isArray(data.schedules) ? data.schedules.join(", ") : ""   // 👈 add this
});

          setExistingImageURLs(data.images || []);
        } catch (err) {
          console.error(err);
          toast.error("Failed to load activity");
        }
      };

      fetchActivity();
    } else {
      setActivityData({
        title: "",
        type: "",
        description: "",
        schedules: "",
        price: "",
        location: "",
        highlights: ""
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
            <h2 className="package-form-title">{id ? "Update Activity" : "Add New Activity"}</h2>
            <form onSubmit={handleSubmit} className="package-form">

              {/* Title */}
              <div className="form-group">
                <label>Title <span className="required-star">*</span></label>
                <input
                  type="text"
                  name="title"
                  placeholder="Activity Name"
                  value={activityData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Type */}
              <div className="form-group">
                <label>Type <span className="required-star">*</span></label>
                <input
                  type="text"
                  name="type"
                  placeholder="Adventure, Cultural..."
                  value={activityData.type}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Description */}
              <div className="form-group">
                <label>Description <span className="required-star">*</span></label>
                <textarea
                  name="description"
                  placeholder="Full activity details"
                  value={activityData.description}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Schedule */}
          <div className="form-group">
  <label>Schedules (comma separated)</label>
  <input
    type="text"
    name="schedules"
    placeholder="Daily 9AM-6PM, Evening 7PM-10PM"
    value={activityData.schedules}
    onChange={(e) => handleCommaFieldChange("schedules", e.target.value)}
  />
</div>

              {/* Price */}
              <div className="form-group">
                <label>Price <span className="required-star">*</span></label>
                <input
                  type="text"
                  name="price"
                  value={activityData.price}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Location */}
              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  value={activityData.location}
                  onChange={handleChange}
                />
              </div>

              {/* Highlights */}
              <div className="form-group">
                <label>Highlights (comma separated)</label>
                <input
                  type="text"
                  value={activityData.highlights}
                  onChange={(e) => handleCommaFieldChange("highlights", e.target.value)}
                />
              </div>

              {/* Images */}
              <div className="form-group">
                <label>Activity Images {!id && <span className="required-star">*</span>}</label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={(e) => {
                    const newFiles = Array.from(e.target.files);
                    setImageFiles((prev) => [...prev, ...newFiles]);
                    e.target.value = "";
                  }}
                  disabled={!!id}
                  required={!id && imageFiles.length === 0}
                />

                {id && showUpdateNote && (
                  <p style={{ color: "red", fontSize: "0.9rem", marginTop: "5px" }}>
                    Images cannot be updated here. Please use the image management section.
                  </p>
                )}

                {existingImageURLs.length > 0 && (
                  <div className="selected-files">
                    {existingImageURLs.map((url, idx) => (
                      <div key={idx} style={{ display: "inline-block", position: "relative", marginRight: "10px" }}>
                        <img
                          src={url}
                          alt={`Existing ${idx}`}
                          style={{ width: "100px", height: "100px", objectFit: "cover" }}
                        />
                      </div>
                    ))}
                  </div>
                )}

                {!id && imageFiles.length > 0 && (
                  <div className="selected-files">
                    {imageFiles.map((file, idx) => (
                      <div key={idx} style={{ display: "inline-block", position: "relative", marginRight: "10px" }}>
                        <img
                          src={URL.createObjectURL(file)}
                          alt={`Activity ${idx}`}
                          style={{ width: "100px", height: "100px", objectFit: "cover" }}
                        />
                        <button
                          type="button"
                          onClick={() => setImageFiles(imageFiles.filter((_, i) => i !== idx))}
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

              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? (id ? "Updating..." : "Saving...") : (id ? "Update Activity" : "Save Activity")}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
