import React, { useEffect, useState } from "react";
import axios from "axios";
import Adminsidebar from "./Adminsidebar";
import { Adminnav } from "./Adminnav";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import "./Admindashboard.css";
import "./Adminpackages.css";

export default function Adminvisa() {
  const [visaData, setVisaData] = useState({
    name: "",
    visaType: "",
    validity: "",
    processingTime: "",
    visaMode: "",
    country: "",
    overview: "",
    requiredDocuments: [],
  });
  const fields = [
  { label: "Visa Type", key: "visaType" },
  { label: "Validity", key: "validity" },
  { label: "Processing Time", key: "processingTime" },
  { label: "Visa Mode", key: "visaMode" },
  { label: "Country", key: "country" },
];

  const [imageFile, setImageFile] = useState(null);
  const { id } = useParams();
  const API = process.env.REACT_APP_APIURL;
   const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "requiredDocuments") {
      setVisaData(prev => ({
        ...prev,
        [name]: value.split(",").map(d => d.trim()).filter(d => d)
      }));
    } else {
      setVisaData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
     setLoading(true);
    try {
      const formData = new FormData();

      // Append fields, skip stringifying File
      Object.keys(visaData).forEach((key) => {
        const value = visaData[key];
        if (value === undefined || value === null) return;

        if ((Array.isArray(value) || (typeof value === "object" && !(value instanceof File)))) {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, value);
        }
      });

      // Append image file if selected
      if (imageFile) {
        formData.append("image", imageFile);
      }

      const res = id
        ? await axios.put(`${API}/api/admin/visas/${id}`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
          })
        : await axios.post(`${API}/api/admin/visas`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });

      if (res.data.success) {
        toast.success(id ? "Visa updated successfully" : "Visa added successfully");
        setVisaData({
          name: "",
          visaType: "",
          validity: "",
          processingTime: "",
          visaMode: "",
          country: "",
          overview: "",
          requiredDocuments: [],
        });
        setImageFile(null);
      }
    } catch (err) {
      console.error("Error saving visa:", err);
      toast.error("Error saving visa");
    }
     finally {
      setLoading(false);
    }
  };
  useEffect(() => {
  if (!id) {
    // Reset form for Add Visa mode
    setVisaData({
      name: "",
      visaType: "",
      validity: "",
      processingTime: "",
      visaMode: "",
      country: "",
      overview: "",
      requiredDocuments: [],
    });
    setImageFile(null);
  }
}, [id]);


  useEffect(() => {
    const fetchVisa = async () => {
      try {
        if (!id) return;
        const res = await axios.get(`${API}/api/admin/visas/${id}`);
        const data = res.data.visa;

        setVisaData({
          name: data.name || "",
          visaType: data.visaType || "",
          validity: data.validity || "",
          processingTime: data.processingTime || "",
          visaMode: data.visaMode || "",
          country: data.country || "",
          overview: data.overview || "",
          requiredDocuments: Array.isArray(data.requiredDocuments)
            ? data.requiredDocuments
            : [],
             image: data.image || null,
        });
      } catch (err) {
        console.error(err);
        toast.error("Failed to load visa");
      }
    };

    fetchVisa();
  }, [id, API]);

  return (
    <div className="adashboard-container">
      <Adminsidebar />
      <div className="adashboard-main">
        <Adminnav />
        <div className="adashboard-content">
          <div className="package-form-card">
            <h2 className="package-form-title">{id ? "Update Visa" : "Add New Visa"}</h2>
            <form onSubmit={handleSubmit} className="package-form">

              {/** Name */}
             {/* Name */}
<div className="form-group">
  <label>
    Name <span className="required-star">*</span>
  </label>
  <input
    type="text"
    name="name"
    placeholder="Visa Name"
    value={visaData.name}
    onChange={handleChange}
    required
  />
</div>

{/* Other required fields */}
{fields.map(({ label, key }) => (
  <div className="form-group" key={key}>
    <label>
      {label} <span className="required-star">*</span>
    </label>
    <input
      type="text"
      name={key}           // ✅ matches state key
      value={visaData[key] || ""}
      onChange={handleChange}
      required
    />
  </div>
))}


{/* Overview (optional) */}
<div className="form-group">
  <label>Overview</label>
  <textarea
    name="overview"
    value={visaData.overview}
    onChange={handleChange}
  ></textarea>
</div>

{/* Required Documents */}
<div className="form-group">
  <label>Required Documents (comma separated)</label>
  <input
    type="text"
    name="requiredDocuments"
    value={visaData.requiredDocuments.join(", ")}
    onChange={handleChange}
  />
</div>

{/* Image */}
<div className="form-group">
  <label>
    Visa Image <span className="required-star">*</span>
  </label>

  {!id && (
    <input
      type="file"
      accept="image/*"
      onChange={(e) => {
        const file = e.target.files[0];
        if (file) setImageFile(file);
        e.target.value = ""; // allow reselect
      }}
      required={!id && !imageFile}
      style={{ width: "100%" }}
    />
  )}

 {(imageFile || visaData.image) && (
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
      src={imageFile ? URL.createObjectURL(imageFile) : visaData.image}
      alt="Preview"
      style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "6px" }}
    />
    {imageFile && (
      <button
        type="button"
        onClick={() => setImageFile(null)}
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


  {id && (
    <p style={{ color: "red", fontSize: "0.9rem", marginTop: "5px" }}>
      Image cannot be updated here. Please use the image management section.
    </p>
  )}
</div>





             <button type="submit" className="btn-submit" disabled={loading}>
                {loading
                  ? id
                    ? "Updating..."
                    : "Saving..."
                  : id
                  ? "Update Visa"
                  : "Save Visa"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
