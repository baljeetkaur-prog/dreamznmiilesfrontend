import React, { useEffect, useState } from "react";
import axios from "axios";
import Adminsidebar from "./Adminsidebar";
import { Adminnav } from "./Adminnav";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "./Admindashboard.css";
import "./Adminpackages.css";
import "./Adminpackageupdate.css";

export default function Adminflightupdate() {
  const [flights, setFlights] = useState([]);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const API = process.env.REACT_APP_APIURL;

  // Fetch all flights
  const fetchFlights = async () => {
    try {
      const res = await axios.get(`${API}/api/flights`);
      setFlights(res.data.flights || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch flights");
    }
  };

  useEffect(() => {
    fetchFlights();
  }, []);

  // Delete flight
  const deleteFlight = async (id) => {
    if (!window.confirm("Are you sure you want to delete this flight?")) return;

    try {
      const res = await axios.delete(`${API}/api/flight/${id}`);
      if (res.data.success) {
        toast.success("Flight deleted successfully");
        setFlights((prev) => prev.filter((f) => f._id !== id));
      } else {
        toast.error(res.data.message || "Failed to delete flight");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error occurred while deleting flight");
    }
  };

  const closeModal = () => setSelectedFlight(null);

  return (
    <div className="adashboard-container">
      <Adminsidebar />
      <div className="adashboard-main">
        <Adminnav />
        <div className="adashboard-content">
          <h2 className="package-form-title">Manage Flights</h2>

          {flights.length === 0 ? (
            <p style={{ color: "#000" }}>No flights found.</p>
          ) : (
            <div className="aupdate-package-list">
              {flights.map((flight) => (
                <div className="aupdate-package-card" key={flight._id}>
                  {flight.logo && (
                    <img
                      src={flight.logo}
                      alt={flight.airline}
                      className="aupdate-package-thumbnail"
                    />
                  )}
                  <div className="aupdate-package-info">
                    <h3>
                      {flight.airline} - {flight.flightNumber}
                    </h3>
                    <p>
                      <strong>From:</strong> {flight.departure.iataCode} at {flight.departure.time}
                    </p>
                    <p>
                      <strong>To:</strong> {flight.arrival.iataCode} at {flight.arrival.time}
                    </p>
                    <p>
                      <strong>Duration:</strong> {flight.duration}
                    </p>

                    <div className="aupdate-card-buttons">
                      <Link
                        to={`/adminflights/${flight._id}`}
                        className="aupdate-btn-update-package"
                      >
                        Update
                      </Link>

                      <button
                        className="aupdate-btn-readmore"
                        onClick={() => setSelectedFlight(flight)}
                      >
                        + Read More
                      </button>

                      <button
                        className="aupdate-btn-delete-package"
                        onClick={() => deleteFlight(flight._id)}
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
          {selectedFlight && (
            <div className="aupdate-overlay" onClick={closeModal}>
              <div className="aupdate-modal" onClick={(e) => e.stopPropagation()}>
                <button className="aupdate-close" onClick={closeModal}>
                  &times;
                </button>

                {selectedFlight.logo && (
                  <img
                    src={selectedFlight.logo}
                    alt={selectedFlight.airline}
                    className="aupdate-thumbnail"
                  />
                )}

                <div className="aupdate-content">
                  <h2 className="aupdate-title">
                    {selectedFlight.airline} - {selectedFlight.flightNumber}
                  </h2>
                  <p>
                    <strong>From:</strong> {selectedFlight.departure.iataCode} at {selectedFlight.departure.time}
                  </p>
                  <p>
                    <strong>To:</strong> {selectedFlight.arrival.iataCode} at {selectedFlight.arrival.time}
                  </p>
                  <p>
                    <strong>Duration:</strong> {selectedFlight.duration}
                  </p>

                  {/* Services */}
                  {selectedFlight.services?.length > 0 && (
                    <div className="aupdate-section">
                      <h4>Services:</h4>
                      {selectedFlight.services.map((service, idx) => (
                        <div key={idx} className="aupdate-service">
                          <p>
                            <strong>{service.type}</strong> - ₹{service.price}
                          </p>
                          {service.features?.length > 0 && (
                            <ul>
                              {service.features.map((f, j) => (
                                <li key={j}>{f}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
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
