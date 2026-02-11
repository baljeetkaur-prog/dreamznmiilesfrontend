import React, { useEffect, useState } from "react";
import axios from "axios";
import Adminsidebar from "./Adminsidebar";
import { Adminnav } from "./Adminnav";
import "./Admindashboard.css";
import "./Adminpackages.css";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";


export default function Adminpackages() {
   const [loading, setLoading] = useState(false);
const [packageData, setPackageData] = useState({
  title: "",
  days: "",
  price: "",
  shortDescription: "",
  highlights: [],
  inclusions: [],
  exclusions: [],
  itinerary: [{ day: "", title: "", description: "" }], // one default day
  hotels: [{ city: "", name: "", rating: "", nights: "" }], // one default hotel
  activities: [{ name: "", duration: "", location: "", included: [], description: "" }], // one default activity
  availableDates: [],
  transportation: [],
  pricing: {},
  policies: { cancellation: [], payment: [] },
  termsConditions: [],
  location: { country: "", city: "" },
});


  // File states
const [thumbnailFile, setThumbnailFile] = useState(null);
const [existingImageURLs, setExistingImageURLs] = useState([]); // <-- NEW
const [imageFiles, setImageFiles] = useState([]);
const [existingThumbnailURL, setExistingThumbnailURL] = useState("");
const [existingActivityImageURLs, setExistingActivityImageURLs] = useState([]);

  const [activityFiles, setActivityFiles] = useState({});
  const { id } = useParams();


  const API = process.env.REACT_APP_APIURL;



  // Generic handlers
  const handleChange = (e) => {
    const { name, value } = e.target;
    setPackageData({ ...packageData, [name]: value });
  };

  const handleArrayChange = (field, value) => {
    setPackageData({ ...packageData, [field]: value.split(",") });
  };

  const handleNestedArrayChange = (field, index, key, value) => {
    const updated = [...packageData[field]];
    updated[index][key] = value;
    setPackageData({ ...packageData, [field]: updated });
  };

  const addNestedItem = (field, newItem) => {
    setPackageData({ ...packageData, [field]: [...packageData[field], newItem] });
  };

  const handlePricingChange = (key, value) => {
    setPackageData({
      ...packageData,
      pricing: { ...packageData.pricing, [key]: value }
    });
  };

  const handleLocationChange = (key, value) => {
    setPackageData({
      ...packageData,
      location: { ...packageData.location, [key]: value }
    });
  };

  const handleCoordinatesChange = (key, value) => {
    setPackageData({
      ...packageData,
      location: { 
        ...packageData.location, 
        coordinates: { ...packageData.location?.coordinates, [key]: value }
      }
    });
  };

  const handlePoliciesChange = (type, value) => {
    setPackageData({
      ...packageData,
      policies: { ...packageData.policies, [type]: value.split("\n") }
    });
  };

  // File handlers
  const handleThumbnailFile = (e) => setThumbnailFile(e.target.files[0]);
  const handleImageFiles = (e) => setImageFiles([...e.target.files]);
const handleActivityFiles = (idx, e) => {
  const files = [...e.target.files];
  setActivityFiles(prev => ({
    ...prev,
    [idx]: [...(prev[idx] || []), ...files] // append new files
  }));
};
const removeImageFile = (index) => {
  const updated = [...imageFiles];
  updated.splice(index, 1);
  setImageFiles(updated);
};
const removeExistingImage = (index) => {
  const updated = [...existingImageURLs];
  updated.splice(index, 1);
  setExistingImageURLs(updated);
};
const removeActivityFile = (actIdx, fileIdx) => {
  const updated = { ...activityFiles };
  updated[actIdx] = updated[actIdx].filter((_, i) => i !== fileIdx);
  setActivityFiles(updated);
};
const removeExistingActivityImage = (actIdx, imgIdx) => {
  const updated = [...existingActivityImageURLs];
  updated[actIdx] = updated[actIdx].filter((_, i) => i !== imgIdx);
  setExistingActivityImageURLs(updated);
};


console.log("packageData:", packageData);
console.log("thumbnailFile:", thumbnailFile);
console.log("imageFiles:", imageFiles);
console.log("existingThumbnailURL:", existingThumbnailURL);
console.log("existingImageURLs:", existingImageURLs);
console.log("activityFiles:", activityFiles);
console.log("existingActivityImageURLs:", existingActivityImageURLs);



const handleSubmit = async (e) => {
  e.preventDefault();
   setLoading(true);

  const formData = new FormData();

  // --- Append package fields except activities ---
  for (const key in packageData) {
    if (key === "activities") continue;

    const value = packageData[key];

    // Skip empty images array
    if (key === "images" && imageFiles.length === 0) continue;

    // Skip empty arrays for other fields if desired
    if (Array.isArray(value) && value.length === 0) continue;

    if (typeof value === "string" || typeof value === "number") {
      formData.append(key, value);
    } else {
      formData.append(key, JSON.stringify(value));
    }
  }

  // --- Thumbnail ---
  if (thumbnailFile) formData.append("thumbnail", thumbnailFile);

  // --- Main Images ---
  imageFiles.forEach(f => formData.append("images", f));

  // --- Activities ---
  const activitiesWithExistingImages = packageData.activities.map((act, idx) => ({
    ...act,
    images: [...(act.images || []), ...(existingActivityImageURLs[idx] || [])]
  }));

  if (activitiesWithExistingImages.length > 0) {
    formData.append("activities", JSON.stringify(activitiesWithExistingImages));
  }

  // --- Activity files ---
  Object.values(activityFiles).forEach(files => {
    files.forEach(file => formData.append("activityImages", file));
  });

  try {
    const res = id
      ? await axios.put(`${API}/api/admin/packages/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" }
        })
      : await axios.post(`${API}/api/admin/packages`, formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });

    if (res.data.success) {
      toast.success("Package saved successfully");

      // --- Clear all fields and previews ---
      setPackageData({
        title: "",
        images: [],
        price: "",
        days: "",
        shortDescription: "",
        highlights: [],
        inclusions: [],
        exclusions: [],
        itinerary: [],
        hotels: [],
        availableDates: [],
        transportation: [],
        pricing: {},
        policies: {},
        termsConditions: [],
        location: {},
        activities: []
      });

      setThumbnailFile(null);
      setImageFiles([]);
      setActivityFiles({});
      setExistingThumbnailURL("");
      setExistingImageURLs([]);
      setExistingActivityImageURLs([]);
    }
  } catch (err) {
    console.error("Error saving package:", err);
    toast.error("Failed to save package");
  }
  finally {
      setLoading(false); // stop loading in all cases
    }
};



























useEffect(() => {
  const fetchPackage = async () => {
    try {
      const res = await axios.get(`${API}/api/admin/packages/${id}`);
      const data = res.data;

      const normalizedData = {
        title: data.title || "",
        thumbnail: data.thumbnail || "",
        images: Array.isArray(data.images) ? data.images : [],
        price: data.price || "",
        days: data.days || "",
        shortDescription: data.shortDescription || "",
        highlights: Array.isArray(data.highlights) ? data.highlights : [],
        inclusions: Array.isArray(data.inclusions) ? data.inclusions : [],
        exclusions: Array.isArray(data.exclusions) ? data.exclusions : [],
        itinerary: Array.isArray(data.itinerary) ? data.itinerary : [],
        hotels: Array.isArray(data.hotels) ? data.hotels : [],
        availableDates: Array.isArray(data.availableDates) ? data.availableDates : [],
        transportation: Array.isArray(data.transportation) ? data.transportation : [],
        pricing: data.pricing || {},
        policies: data.policies || {},
        termsConditions: Array.isArray(data.termsConditions) ? data.termsConditions : [],
        location: data.location || {},
        activities: Array.isArray(data.activities) ? data.activities.map(a => ({
          ...a,
          images: Array.isArray(a.images) ? a.images : []
        })) : []
      };

      setPackageData(normalizedData);

      setExistingThumbnailURL(
        typeof normalizedData.thumbnail === "string" ? normalizedData.thumbnail : ""
      );

      setExistingImageURLs(normalizedData.images.map(img => (typeof img === "string" ? img : img.url)));

      setExistingActivityImageURLs(
        normalizedData.activities.map(a => a.images.map(img => (typeof img === "string" ? img : img.url)))
      );

    } catch (err) {
      console.error(err);
      toast.error("Failed to load package");
    }
  };

  if (id) fetchPackage();
}, [id]);


useEffect(() => {
  return () => {
    imageFiles.forEach(file => URL.revokeObjectURL(file));
    Object.values(activityFiles).flat().forEach(file => URL.revokeObjectURL(file));
    if (thumbnailFile) URL.revokeObjectURL(thumbnailFile);
  };
}, [imageFiles, activityFiles, thumbnailFile]);
useEffect(() => {
  if (!id) {
    // Reset to empty state when adding a new package
    setPackageData({
      title: "",
      images: [],
      price: "",
      days: "",
      shortDescription: "",
      highlights: [],
      inclusions: [],
      exclusions: [],
      itinerary: [{ day: "", title: "", description: "" }], // one default day
      hotels: [{ city: "", name: "", rating: "", nights: "" }], // one default hotel
      activities: [{ name: "", duration: "", location: "", included: [], description: "" }], // one default activity
      availableDates: [],
      transportation: [],
      pricing: {},
      policies: { cancellation: [], payment: [] },
      termsConditions: [],
      location: { country: "", city: "" },
    });

    setThumbnailFile(null);
    setImageFiles([]);
    setActivityFiles({});
    setExistingThumbnailURL("");
    setExistingImageURLs([]);
    setExistingActivityImageURLs([]);
  }
}, [id]);









  return (
    <div className="adashboard-container">
      <Adminsidebar />
      <div className="adashboard-main">
        <Adminnav />
        <div className="adashboard-content">
          <div className="package-form-card">
            <h2 className="package-form-title">
  {id ? "Update Holiday Package" : "Add New Holiday Package"}
</h2>

            <form onSubmit={handleSubmit} className="package-form">

              {/* Basic Info */}
           <div className="form-group">
  <label>
    Title <span style={{ color: "red" }}>*</span>
  </label>
  <input
    type="text"
    name="title"
    placeholder="Package Title"
    value={packageData.title}
    onChange={handleChange}
    required
  />
</div>

{/* Thumbnail Image */}
<div className="form-group">
  <label>
    Thumbnail Image <span style={{ color: "red" }}>*</span>
  </label>
  <input
    type="file"
    accept="image/*"
    onChange={handleThumbnailFile}
    disabled={!!id} // disable when updating
    required={!id} // required only when adding new package
  />

  {id && (
    <p style={{ color: "red", fontSize: "12px", marginTop: "5px" }}>
      Thumbnail can't be updated due to limited storage.
    </p>
  )}

{thumbnailFile ? (
  <div className="selected-files">
    <div style={{ position: "relative", display: "inline-block" }}>
      <img
        src={URL.createObjectURL(thumbnailFile)}
        alt="Thumbnail Preview"
        style={{
          width: "100px",
          height: "100px",
          objectFit: "cover",
          borderRadius: "6px"
        }}
      />
      <button
        type="button"
        onClick={() => setThumbnailFile(null)}
        style={{
          position: "absolute",
          top: "2px",
          right: "2px",
          background: "red",
          color: "white",
          border: "none",
          borderRadius: "50%",
          cursor: "pointer",
          width: "20px",
          height: "20px",
          fontSize: "14px",
          lineHeight: "16px"
        }}
      >
        ×
      </button>
    </div>
    <div className="file-name" style={{ marginTop: "5px" }}>
      {thumbnailFile.name}
    </div>
  </div>
) : (
  existingThumbnailURL && (
    <div className="selected-files">
      <div style={{ position: "relative", display: "inline-block" }}>
        <img
          src={existingThumbnailURL}
          alt="Existing Thumbnail"
          style={{
            width: "100px",
            height: "100px",
            objectFit: "cover",
            borderRadius: "6px"
          }}
        />
        {/* Optional: Add remove button for existing too */}
      </div>
    </div>
  )
)}

</div>




<div className="form-group">
  <label>Other Images</label>
  <input
    type="file"
    accept="image/*"
    multiple
    onChange={(e) => setImageFiles([...e.target.files])}
    disabled={!!id} // disable when updating
  />

  {id && (
    <p style={{ color: "red", fontSize: "12px", marginTop: "5px" }}>
      Images can't be updated due to limited storage.
    </p>
  )}

  {/* Show existing images from DB */}
{/* Existing images */}
{existingImageURLs.length > 0 && (
  <div className="selected-files">
    {existingImageURLs.map((url, idx) => (
      <div
        key={idx}
        style={{ position: "relative", display: "inline-block", marginRight: "10px" }}
      >
        <img
          src={url}
          alt={`Existing ${idx}`}
          style={{ width: "100px", height: "100px", objectFit: "cover" }}
        />
        {/* Remove button only if NOT updating */}
        {!id && (
          <button
            type="button"
            onClick={() => removeExistingImage(idx)}
            style={{
              position: "absolute",
              top: "2px",
              right: "2px",
              background: "red",
              color: "white",
              border: "none",
              borderRadius: "50%",
              cursor: "pointer",
              width: "20px",
              height: "20px",
              fontSize: "14px",
              lineHeight: "16px"
            }}
          >
            ×
          </button>
        )}
      </div>
    ))}
  </div>
)}


{/* New selected images */}
{imageFiles.length > 0 && (
  <div className="selected-files">
    {imageFiles.map((file, idx) => (
      <div
        key={idx}
        style={{ position: "relative", display: "inline-block", marginRight: "10px" }}
      >
        <img
          src={URL.createObjectURL(file)}
          alt={`Package Image ${idx}`}
          style={{ width: "100px", height: "100px", objectFit: "cover" }}
        />
        <div className="file-name">{file.name}</div>
        <button
          type="button"
          onClick={() => removeImageFile(idx)}
          style={{
            position: "absolute",
            top: "2px",
            right: "2px",
            background: "red",
            color: "white",
            border: "none",
            borderRadius: "50%",
            cursor: "pointer",
            width: "20px",
            height: "20px",
            fontSize: "14px",
            lineHeight: "16px"
          }}
        >
          ×
        </button>
      </div>
    ))}
  </div>
)}


  {/* Show newly selected images */}
</div>




           <div className="form-group">
  <label>
    Duration <span style={{ color: "red" }}>*</span>
  </label>
  <input
    type="text"
    name="days"
    value={packageData.days}
    onChange={handleChange}
    required
  />
</div>

          <div className="form-group">
<label>
  Price <span style={{ color: "red" }}>*</span>
</label>
<input
  type="number"
  name="price"
  value={packageData.price}
  onChange={(e) =>
    setPackageData({
      ...packageData,
      price: e.target.value ? Number(e.target.value) : "",
    })
  }
  required
/>
</div>

           <div className="form-group">
  <label>
    Short Description <span style={{ color: "red" }}>*</span>
  </label>
  <textarea
    name="shortDescription"
    value={packageData.shortDescription}
    onChange={handleChange}
    required
  ></textarea>
</div>

              {/* Highlights, Inclusions, Exclusions */}
              <div className="form-group">
                <label>Highlights (comma separated)</label>
                <input type="text"  value={packageData.highlights.join(",")} onChange={e => handleArrayChange("highlights", e.target.value)} />
              </div>
              <div className="form-group">
                <label>Inclusions (comma separated)</label>
                <input type="text" value={packageData.inclusions.join(",")} onChange={e => handleArrayChange("inclusions", e.target.value)} />
              </div>
              <div className="form-group">
                <label>Exclusions (comma separated)</label>
                <input type="text"  value={packageData.exclusions.join(",")} onChange={e => handleArrayChange("exclusions", e.target.value)} />
              </div>

              {/* Itinerary */}
<div className="form-group">
  <label>
    Itinerary <span style={{ color: "red" }}>*</span>
  </label>
  {packageData.itinerary.map((item, idx) => (
    <div className="itinerary-group" key={idx}>
      <input
        type="text"
        placeholder="Day"
        value={item.day || ""}
        onChange={e => handleNestedArrayChange("itinerary", idx, "day", e.target.value)}
        // required
      />
      <input
        type="text"
        placeholder="Title"
        value={item.title || ""}
        onChange={e => handleNestedArrayChange("itinerary", idx, "title", e.target.value)}
        // required
      />
      <textarea
        placeholder="Description"
        value={item.description || ""}
        onChange={e => handleNestedArrayChange("itinerary", idx, "description", e.target.value)}
        // required
      />
    </div>
  ))}
  <button
    type="button"
    className="btn-add-day"
    onClick={() => addNestedItem("itinerary", { day: "", title: "", description: "" })}
  >
    + Add Itinerary
  </button>
</div>


              {/* Hotels */}
<div className="form-group">
  <label>Hotels</label>
  {packageData.hotels.map((item, idx) => (
    <div className="itinerary-group" key={idx}>
      <input
        type="text"
        placeholder="City"
        value={item.city || ""}
        onChange={e => handleNestedArrayChange("hotels", idx, "city", e.target.value)}
      />
      <input
        type="text"
        placeholder="Hotel Name"
        value={item.name || ""}
        onChange={e => handleNestedArrayChange("hotels", idx, "name", e.target.value)}
      />
      <input
        type="text"
        placeholder="Rating"
        value={item.rating || ""}
        onChange={e => handleNestedArrayChange("hotels", idx, "rating", e.target.value)}
      />
      <input
        type="number"
        placeholder="Nights"
        value={item.nights || ""}
        onChange={e => handleNestedArrayChange("hotels", idx, "nights", e.target.value)}
      />

      {/* Show Cancel button only if it's not the first field */}
      {idx > 0 && (
        <button
          type="button"
          className="adminpackagebtn-cancel"
          onClick={() => {
            const updated = [...packageData.hotels];
            updated.splice(idx, 1);
            setPackageData({ ...packageData, hotels: updated });
          }}
        >
          Cancel
        </button>
      )}
    </div>
  ))}
  <button type="button" className="btn-add-day" onClick={() => addNestedItem("hotels", {})}>
    + Add Hotel
  </button>
</div>



              {/* Available Dates */}
              <div className="form-group">
                <label>Available Dates (comma separated YYYY-MM-DD)</label>
                <input type="text"  value={packageData.availableDates.join(",")} onChange={e => handleArrayChange("availableDates", e.target.value)} />
              </div>

              {/* Transportation */}
              <div className="form-group">
                <label>Transportation (comma separated)</label>
                <input type="text" value={packageData.transportation.join(",")} onChange={e => handleArrayChange("transportation", e.target.value)} />
              </div>

              {/* Pricing */}
    <div className="form-group">
  <label>Pricing</label>
  <div className="form-group">
    <input
      type="number"
      placeholder="Adult Price"
      value={packageData.pricing?.adult || ""}
      onChange={e => handlePricingChange("adult", e.target.value)}
    />
    <br/>
    <input
      type="number"
      placeholder="Child Price"
      value={packageData.pricing?.child || ""}
      onChange={e => handlePricingChange("child", e.target.value)}
    />
    <br/>
    <input
      type="number"
      placeholder="Single Supplement"
      value={packageData.pricing?.singleSupplement || ""}
      onChange={e => handlePricingChange("singleSupplement", e.target.value)}
    />
  </div>
</div>


              {/* Policies */}
              <div className="form-group">
              <label>Policies</label>
              <div className="form-group">
                <textarea placeholder="Cancellation Policies" value={packageData.policies.cancellation?.join("\n") || ""} onChange={e => handlePoliciesChange("cancellation", e.target.value)}></textarea>
              </div>
              <div className="form-group">
                <textarea placeholder="Payment Policies" value={packageData.policies.payment?.join("\n") || ""} onChange={e => handlePoliciesChange("payment", e.target.value)}></textarea>
              </div>
              </div>

              {/* Terms & Conditions */}
              <div className="form-group">
                <label>Terms & Conditions (comma separated)</label>
                <input type="text" value={packageData.termsConditions.join(",")} onChange={e => handleArrayChange("termsConditions", e.target.value)} />
              </div>

              {/* Location */}
        <div className="form-group">
  <label>Location</label>
  <div className="form-group">
    <input
      type="text"
      placeholder="Country"
      value={packageData.location?.country || ""}
      onChange={e =>
        handleLocationChange("country", e.target.value)
      }
    />
    <br/>
    <input
      type="text"
      placeholder="City"
      value={packageData.location?.city || ""}
      onChange={e =>
        handleLocationChange("city", e.target.value)
      }
    />
  </div>
</div>


              {/* Activities */}
<div className="form-group">
  <label>Activities</label>
  {packageData.activities.map((item, idx) => (
    <div className="itinerary-group" key={idx}>
      <input
        type="text"
        placeholder="Name"
        value={item.name || ""}
        onChange={e => handleNestedArrayChange("activities", idx, "name", e.target.value)}
      />
      <input
        type="text"
        placeholder="Duration"
        value={item.duration || ""}
        onChange={e => handleNestedArrayChange("activities", idx, "duration", e.target.value)}
      />
      <input
        type="text"
        placeholder="Location"
        value={item.location || ""}
        onChange={e => handleNestedArrayChange("activities", idx, "location", e.target.value)}
      />
      <input
        type="text"
        placeholder="Included (comma separated)"
        value={item.included?.join(",") || ""}
        onChange={e => handleNestedArrayChange("activities", idx, "included", e.target.value.split(","))}
      />
<textarea
  placeholder="Description"
  value={item.description || ""}
  onChange={e => handleNestedArrayChange("activities", idx, "description", e.target.value)}
/>

<div className="activity-file-input">
  <input
    type="file"
    accept="image/*"
    multiple
    onChange={(e) => handleActivityFiles(idx, e)}
    disabled={!!id} // disable when updating
  />
  {id && (
    <p style={{ color: "red", fontSize: "12px", marginTop: "5px" }}>
      Activity images can't be updated due to limited storage.
    </p>
  )}
</div>

{/* Existing activity images */}
{existingActivityImageURLs[idx] && existingActivityImageURLs[idx].length > 0 && (
  <div className="selected-files" style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
    {existingActivityImageURLs[idx].map((url, i) => (
      <div key={i} style={{ position: "relative" }}>
        <img
          src={url}
          alt={`Activity ${idx} Existing ${i}`}
          style={{ width: "80px", height: "80px", objectFit: "cover" }}
        />
        {!id && (
          <button
            type="button"
            onClick={() => removeExistingActivityImage(idx, i)}
            style={{
              position: "absolute",
              top: "2px",
              right: "2px",
              background: "red",
              color: "white",
              border: "none",
              borderRadius: "50%",
              cursor: "pointer",
              width: "18px",
              height: "18px",
              fontSize: "12px",
              lineHeight: "14px"
            }}
          >
            ×
          </button>
        )}
      </div>
    ))}
  </div>
)}


{/* New uploaded activity images */}
{activityFiles[idx] && activityFiles[idx].length > 0 && (
  <div className="selected-files" style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
    {activityFiles[idx].map((file, i) => (
      <div key={i} style={{ position: "relative" }}>
        <img
          src={URL.createObjectURL(file)}
          alt={`Activity ${idx} Image ${i}`}
          style={{ width: "80px", height: "80px", objectFit: "cover" }}
        />
        <div className="file-name">{file.name}</div>
        <button
          type="button"
          onClick={() => removeActivityFile(idx, i)}
          style={{
            position: "absolute",
            top: "2px",
            right: "2px",
            background: "red",
            color: "white",
            border: "none",
            borderRadius: "50%",
            cursor: "pointer",
            width: "18px",
            height: "18px",
            fontSize: "12px",
            lineHeight: "14px"
          }}
        >
          ×
        </button>
      </div>
    ))}
  </div>
)}


      {/* Show Cancel button only for additional fields */}
      {idx > 0 && (
        <button
          type="button"
          className="adminpackagebtn-cancel"
          onClick={() => {
            const updated = [...packageData.activities];
            updated.splice(idx, 1);
            setPackageData({ ...packageData, activities: updated });
          }}
        >
          Cancel
        </button>
      )}
    </div>
  ))}
  <button type="button" className="btn-add-day" onClick={() => addNestedItem("activities", {})}>
    + Add Activity
  </button>
</div>



             <button 
  type="submit" 
  className="btn-submit" 
  disabled={loading}
>
  {loading 
    ? (id ? "Updating..." : "Saving...") 
    : (id ? "Update Package" : "Save Package")}
</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
