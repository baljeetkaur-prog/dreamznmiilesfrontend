import React, { useEffect, useState } from "react";
import axios from "axios";
import Adminsidebar from "./Adminsidebar";
import { Adminnav } from "./Adminnav";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "./Admindashboard.css";
import "./Adminpackages.css";
import "./Adminpackageupdate.css";

export default function Adminvisaupdate() {
  const [visas, setVisas] = useState([]);
  const [selectedVisa, setSelectedVisa] = useState(null);
  const API = process.env.REACT_APP_APIURL;

  // Fetch all visas
  const fetchVisas = async () => {
    try {
      const res = await axios.get(`${API}/api/admin/visas`);
      const data = Array.isArray(res.data) ? res.data : res.data.visas || [];
      setVisas(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch visas");
    }
  };

  // Delete visa
  const deleteVisa = async (id) => {
    if (!window.confirm("Are you sure you want to delete this visa?")) return;
    try {
      const res = await axios.delete(`${API}/api/admin/visas/${id}`);
      if (res.data.success) {
        toast.success("Visa deleted successfully");
        setVisas((prev) => prev.filter((v) => v._id !== id));
      } else {
        toast.error(res.data.message || "Failed to delete visa");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error occurred while deleting visa");
    }
  };

  useEffect(() => {
    fetchVisas();
  }, []);

  const closeModal = () => setSelectedVisa(null);

  return (
    <div className="adashboard-container">
      <Adminsidebar />
      <div className="adashboard-main">
        <Adminnav />
        <div className="adashboard-content">
          <h2 className="package-form-title">Update Visas</h2>

          {visas.length === 0 ? (
            <p style={{ color: "#000" }}>No visas found.</p>
          ) : (
            <div className="aupdate-package-list">
              {visas.map((visa) => (
                <div className="aupdate-package-card" key={visa._id}>
              {visa.image && (
  <img
    src={visa.image}
    alt={visa.name || visa.title}
    className="aupdate-package-thumbnail"
  />
)}

                  <div className="aupdate-package-info">
                    <h3>{visa.name || visa.title}</h3>
                    <p>
  {visa.overview?.length > 80
    ? visa.overview.substring(0, 80) + "..."
    : visa.overview || visa.shortDescription}
</p>
                    <div className="aupdate-card-buttons">
                 <Link
  to={`/adminvisa/${visa._id}`}
  className="aupdate-btn-update-package"
>
  Update
</Link>


                      <button
                        className="aupdate-btn-readmore"
                        onClick={() => setSelectedVisa(visa)}
                      >
                        + Read More
                      </button>

                      <button
                        className="aupdate-btn-delete-package"
                        onClick={() => deleteVisa(visa._id)}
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
          {selectedVisa && (
            <div className="aupdate-overlay" onClick={closeModal}>
              <div className="aupdate-modal" onClick={(e) => e.stopPropagation()}>
                <button className="aupdate-close" onClick={closeModal}>&times;</button>

                {selectedVisa.thumbnail && (
                  <img
                    src={selectedVisa.thumbnail}
                    alt={selectedVisa.name || selectedVisa.title}
                    className="aupdate-thumbnail"
                  />
                )}

                <div className="aupdate-content">
                  {/* Left Column */}
                  <div className="aupdate-left">
                    <h2 className="aupdate-title">{selectedVisa.name || selectedVisa.title}</h2>
                    {selectedVisa.visaType && <p><strong>Type:</strong> {selectedVisa.visaType}</p>}
                    {selectedVisa.processingTime && <p><strong>Processing Time:</strong> {selectedVisa.processingTime}</p>}
                    {selectedVisa.fee && <p><strong>Fee:</strong> {selectedVisa.fee}</p>}
                    {selectedVisa.overview && <p><strong>Description:</strong> {selectedVisa.overview}</p>}

                    {selectedVisa.requiredDocuments?.length > 0 && (
                      <div className="aupdate-section">
                        <h4>Required Documents:</h4>
                        <ul>
                          {selectedVisa.requiredDocuments.map((doc, i) => <li key={i}>{doc}</li>)}
                        </ul>
                      </div>
                    )}

                    {selectedVisa.documents?.length > 0 && (
                      <div className="aupdate-section">
                        <h4>Additional Documents:</h4>
                        <ul>
                          {selectedVisa.documents.map((doc, i) => <li key={i}>{doc}</li>)}
                        </ul>
                      </div>
                    )}

{selectedVisa.image && (
  <div className="aupdate-section">
    <h4>Image:</h4>
    <img src={selectedVisa.image} alt={selectedVisa.name || selectedVisa.title} className="aupdate-thumbnail"/>
  </div>
)}


                  </div>

                  {/* Right Column */}
                  <div className="aupdate-right">
                    {["highlights", "policies", "notes"].map((field) =>
                      selectedVisa[field]?.length > 0 && (
                        <div className="aupdate-section" key={field}>
                          <h4>{field.charAt(0).toUpperCase() + field.slice(1)}:</h4>
                          {Array.isArray(selectedVisa[field]) ? (
                            <ul>
                              {selectedVisa[field].map((item, i) => <li key={i}>{item}</li>)}
                            </ul>
                          ) : <p>{selectedVisa[field]}</p>}
                        </div>
                      )
                    )}

                    {selectedVisa.location && (
                      <div className="aupdate-section">
                        <h4>Location:</h4>
                        <p>
                          {selectedVisa.location.city ? `${selectedVisa.location.city}, ` : ""}
                          {selectedVisa.location.country || ""}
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
