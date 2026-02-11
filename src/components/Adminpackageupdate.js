import React, { useEffect, useState } from "react";
import axios from "axios";
import Adminsidebar from "./Adminsidebar";
import { Adminnav } from "./Adminnav";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "./Admindashboard.css";
import "./Adminpackageupdate.css";
import "./Adminpackages.css";

export default function Adminpackageupdate() {
  const [packages, setPackages] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState(null); // For modal
  const API = process.env.REACT_APP_APIURL;

  // Fetch all packages
  const fetchPackages = async () => {
    try {
      const res = await axios.get(`${API}/api/admin/packages`);
      setPackages(res.data || []); 
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch packages");
    }
  };
  const deletePackage = async (id) => {
  if (!window.confirm("Are you sure you want to delete this package?")) return;

  try {
    const res = await axios.delete(`${API}/api/admin/packages/${id}`);
    if (res.data.success) {
      toast.success("Package deleted successfully");
      setPackages((prev) => prev.filter((pkg) => pkg._id !== id)); // remove from UI
    } else {
      toast.error(res.data.message || "Failed to delete package");
    }
  } catch (err) {
    console.error(err);
    toast.error("Error occurred while deleting package");
  }
};

  useEffect(() => {
    fetchPackages();
  }, []);

  // Close modal
  const closeModal = () => setSelectedPackage(null);

  return (
    <div className="adashboard-container">
      <Adminsidebar />
      <div className="adashboard-main">
        <Adminnav />
        <div className="adashboard-content">
          <h2 className="package-form-title">Update Packages</h2>
{packages.length === 0 ? (
  <p style={{ color: "#000" }}>No packages found.</p>
) : (
  <div className="aupdate-package-list">
    {packages.map((pkg) => (
      <div className="aupdate-package-card" key={pkg._id}>
        <img src={pkg.thumbnail} alt={pkg.title} className="aupdate-package-thumbnail" />
        <div className="aupdate-package-info">
          <h3>{pkg.title}</h3>
         <p>
  {pkg.shortDescription.length > 80 
    ? pkg.shortDescription.substring(0, 80) + "..." 
    : pkg.shortDescription}
</p>
          <p><strong>Price:</strong> {pkg.price}</p>
          <p><strong>Duration:</strong> {pkg.days}</p>
        <div className="aupdate-card-buttons">
  <Link
    to={`/adminpackages/update/${pkg._id}`}
    className="aupdate-btn-update-package"
  >
    Update
  </Link>

  <button
    className="aupdate-btn-readmore"
    onClick={() => setSelectedPackage(pkg)}
  >
    + Read More
  </button>

  <button
    className="aupdate-btn-delete-package"
    onClick={() => deletePackage(pkg._id)}
  >
    - Delete
  </button>
</div>

        </div>
      </div>
    ))}
  </div>
)}



          {/* Modal */}
{selectedPackage && (
  <div className="aupdate-overlay" onClick={closeModal}>
    <div className="aupdate-modal" onClick={(e) => e.stopPropagation()}>
      <button className="aupdate-close" onClick={closeModal}>&times;</button>

      {/* Thumbnail */}
      {selectedPackage.thumbnail && (
        <img
          src={selectedPackage.thumbnail}
          alt={selectedPackage.title}
          className="aupdate-thumbnail"
        />
      )}

      <div className="aupdate-content">
        {/* Left Column */}
        <div className="aupdate-left">
          <h2 className="aupdate-title">{selectedPackage.title}</h2>
          <p><strong>Price:</strong> {selectedPackage.price}</p>
          <p><strong>Duration:</strong> {selectedPackage.days}</p>
          <p><strong>Description:</strong> {selectedPackage.shortDescription}</p>

          {selectedPackage.images?.length > 0 && (
            <div className="aupdate-section">
              <h4>Images:</h4>
              <div className="aupdate-activity-images">
                {selectedPackage.images.map((img, i) => (
                  <img src={img} alt={selectedPackage.title + i} key={i} />
                ))}
              </div>
            </div>
          )}

          {selectedPackage.itinerary?.length > 0 && (
            <div className="aupdate-section">
              <h4>Itinerary:</h4>
              <ul>
                {selectedPackage.itinerary.map((day, i) => (
                  <li key={i}><strong>{day.day} - {day.title}:</strong> {day.description}</li>
                ))}
              </ul>
            </div>
          )}

          {selectedPackage.activities?.length > 0 && (
            <div className="aupdate-section">
              <h4>Activities:</h4>
              {selectedPackage.activities.map((act, i) => (
                <div key={i} className="aupdate-activity">
                  <strong>{act.name}</strong> ({act.duration}) - {act.location}
                  <p>{act.description}</p>
                  {act.images?.length > 0 && (
                    <div className="aupdate-activity-images">
                      {act.images.map((img, j) => <img src={img} alt={act.name + j} key={j} />)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="aupdate-right">
          {["highlights", "inclusions", "exclusions"].map((field) =>
            selectedPackage[field]?.length > 0 && (
              <div className="aupdate-section" key={field}>
                <h4>{field.charAt(0).toUpperCase() + field.slice(1)}:</h4>
                <ul>
                  {selectedPackage[field].map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              </div>
            )
          )}

          {selectedPackage.hotels?.length > 0 && (
            <div className="aupdate-section">
              <h4>Hotels:</h4>
              <ul>
                {selectedPackage.hotels.map((hotel, i) => (
                  <li key={i}>{hotel.name}{hotel.rating ? ` (${hotel.rating} stars)` : ""}</li>
                ))}
              </ul>
            </div>
          )}

          {selectedPackage.availableDates?.length > 0 && (
            <div className="aupdate-section">
              <h4>Available Dates:</h4>
              <ul>
                {selectedPackage.availableDates.map((date, i) => <li key={i}>{date}</li>)}
              </ul>
            </div>
          )}

          {selectedPackage.transportation?.length > 0 && (
            <div className="aupdate-section">
              <h4>Transportation:</h4>
              <ul>
                {selectedPackage.transportation.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
          )}

          {selectedPackage.pricing && (
            <div className="aupdate-section">
              <h4>Pricing:</h4>
              <ul>
                {Object.entries(selectedPackage.pricing).map(([key, value]) => (
                  <li key={key}><strong>{key}:</strong> {value}</li>
                ))}
              </ul>
            </div>
          )}

          {selectedPackage.policies && (
            <div className="aupdate-section">
              <h4>Policies:</h4>
              {Object.entries(selectedPackage.policies).map(([key, arr]) => (
                <div key={key}>
                  <strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong>
                  <ul>
                    {arr.map((text, i) => <li key={i}>{text}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {selectedPackage.termsConditions && (
            <div className="aupdate-section">
              <h4>Terms & Conditions:</h4>
              {Array.isArray(selectedPackage.termsConditions) ? (
                <ul>
                  {selectedPackage.termsConditions.map((t, i) => <li key={i}>{t}</li>)}
                </ul>
              ) : (
                <p>{selectedPackage.termsConditions}</p>
              )}
            </div>
          )}

          {selectedPackage.location && (
            <div className="aupdate-section">
              <h4>Location:</h4>
              <p>
                {selectedPackage.location.city ? `${selectedPackage.location.city}, ` : ""}
                {selectedPackage.location.country || ""}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
)}




        </div>
      </div>
    </div>
  );
}
