import React, { useEffect, useState } from "react";
import axios from "axios";
import Adminsidebar from "./Adminsidebar";
import { Adminnav } from "./Adminnav";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "./Admindashboard.css";
import "./Adminpackages.css";
import "./Adminpackageupdate.css";

export default function Adminhotelsupdate() {
  const [hotels, setHotels] = useState([]);
  const [selectedHotel, setSelectedHotel] = useState(null); // For modal
  const API = process.env.REACT_APP_APIURL;

  // Fetch all hotels
  const fetchHotels = async () => {
    try {
      const res = await axios.get(`${API}/api/admin/hotels`);
      setHotels(res.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch hotels");
    }
  };

  // Delete hotel
  const deleteHotel = async (id) => {
    if (!window.confirm("Are you sure you want to delete this hotel?")) return;
    try {
      const res = await axios.delete(`${API}/api/admin/hotels/${id}`);
      if (res.data.success) {
        toast.success("Hotel deleted successfully");
        setHotels((prev) => prev.filter((hotel) => hotel._id !== id));
      } else {
        toast.error(res.data.message || "Failed to delete hotel");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error occurred while deleting hotel");
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  // Close modal
  const closeModal = () => setSelectedHotel(null);

  return (
    <div className="adashboard-container">
      <Adminsidebar />
      <div className="adashboard-main">
        <Adminnav />
        <div className="adashboard-content">
          <h2 className="package-form-title">Update Hotels</h2>

          {hotels.length === 0 ? (
            <p style={{ color: "#000" }}>No hotels found.</p>
          ) : (
            <div className="aupdate-package-list">
              {hotels.map((hotel) => (
                <div className="aupdate-package-card" key={hotel._id}>
                  {hotel.images?.[0] && (
                    <img
                      src={hotel.images[0]}
                      alt={hotel.title}
                      className="aupdate-package-thumbnail"
                    />
                  )}
                  <div className="aupdate-package-info">
                    <h3>{hotel.title}</h3>
                   <p><strong>Price:</strong> {hotel.price.replace(/\$/g, "₹")}</p>
                    <p><strong>Location:</strong> {hotel.location}</p>
                    <p><strong>Reviews:</strong> {hotel.reviews}</p>
                    <div className="aupdate-card-buttons">
               <Link
  to={`/adminhotels/${hotel._id}`} 
  className="aupdate-btn-update-package"
>
  Update
</Link>


                      <button
                        className="aupdate-btn-readmore"
                        onClick={() => setSelectedHotel(hotel)}
                      >
                        + Read More
                      </button>

                      <button
                        className="aupdate-btn-delete-package"
                        onClick={() => deleteHotel(hotel._id)}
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
          {selectedHotel && (
            <div className="aupdate-overlay" onClick={closeModal}>
              <div className="aupdate-modal" onClick={(e) => e.stopPropagation()}>
                <button className="aupdate-close" onClick={closeModal}>&times;</button>

                {/* Hotel Images */}
                {selectedHotel.images?.length > 0 && (
                  <div className="aupdate-section">
                    <h4>Images:</h4>
                    <div className="aupdate-activity-images">
                      {selectedHotel.images.map((img, i) => (
                        <img src={img} alt={selectedHotel.title + i} key={i} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Hotel Details */}
                <div className="aupdate-content">
                  <h2>{selectedHotel.title}</h2>
                 <p><strong>Price:</strong> {selectedHotel.price.replace(/\$/g, "₹")}</p>
                  <p><strong>Per Person:</strong> {selectedHotel.perPerson}</p>
                  <p><strong>Location:</strong> {selectedHotel.location}</p>
                  <p><strong>Reviews:</strong> {selectedHotel.reviews}</p>
                  <p><strong>Overview:</strong> {selectedHotel.overview}</p>
                  <p><strong>Type:</strong> {selectedHotel.type}</p>
                  <p><strong>Room Type:</strong> {selectedHotel.roomType}</p>

                  {selectedHotel.highlights?.length > 0 && (
                    <div className="aupdate-section">
                      <h4>Highlights:</h4>
                      <ul>
                        {selectedHotel.highlights.map((item, i) => <li key={i}>{item}</li>)}
                      </ul>
                    </div>
                  )}

                  {selectedHotel.popularAmenities?.length > 0 && (
                    <div className="aupdate-section">
                      <h4>Popular Amenities:</h4>
                      <ul>
                        {selectedHotel.popularAmenities.map((item, i) => <li key={i}>{item}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
