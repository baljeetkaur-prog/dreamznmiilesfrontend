import { useState } from "react";
import { useLocation } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import "./Flightresults.css";

function Flightresults() {
  const location = useLocation();
  const searchData = location.state; // contains origin, destination, date, flights
  const [sortCriteria, setSortCriteria] = useState("price");

  if (!searchData) return <p>Please search for flights first.</p>;

  let flights = searchData.flights || [];

  // Helper: convert duration "2h 30m" => total minutes
  const durationToMinutes = (duration) => {
    if (!duration) return Infinity;
    const hoursMatch = duration.match(/(\d+)h/);
    const minsMatch = duration.match(/(\d+)m/);
    const hours = hoursMatch ? parseInt(hoursMatch[1], 10) : 0;
    const mins = minsMatch ? parseInt(minsMatch[1], 10) : 0;
    return hours * 60 + mins;
  };

  // Sort flights
  const sortedFlights = [...flights].sort((a, b) => {
    if (sortCriteria === "price") {
      const minA = Math.min(...(a.services?.map((s) => parseFloat(s.price)) || [Infinity]));
      const minB = Math.min(...(b.services?.map((s) => parseFloat(s.price)) || [Infinity]));
      return minA - minB;
    }
    if (sortCriteria === "duration") {
      return durationToMinutes(a.duration) - durationToMinutes(b.duration);
    }
    return 0;
  });

  if (sortedFlights.length === 0) return <p>No flights found for your search.</p>;

  return (
    <div className="flight-results-page">
      <h2>
        Available Flights from {searchData.origin} → {searchData.destination} on{" "}
        {searchData.departureDate}
      </h2>

      <div className="flight-filters">
        <label>
          Sort by:{" "}
          <select value={sortCriteria} onChange={(e) => setSortCriteria(e.target.value)}>
            <option value="price">Price (Low to High)</option>
            <option value="duration">Duration (Shortest First)</option>
          </select>
        </label>
      </div>

      <div className="flights-list">
        {sortedFlights.map((flight, idx) => (
          <div className="flight-card" key={idx}>
            {/* Flight Header */}
            <div className="flight-header">
              <div className="airline-logo-name">
                <img src={flight.logo || "/images/airline-placeholder.png"} alt={flight.airline} className="airline-logo" />
                <h3>{flight.airline}</h3>
              </div>
              <div className="flight-header-right">
                <p className="flight-number">Flight: {flight.flightNumber || "N/A"}</p>
                <div className="flight-rating">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} color="#f9c74f" size={14} />
                  ))}
                  <span>4.5</span>
                </div>
              </div>
            </div>

            {/* Flight Timing */}
            <div className="flight-timing">
              <div className="timing-block">
                <strong>{new Date(flight.departure.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</strong>
                <p>{flight.departure.iataCode}</p>
              </div>
              <div className="arrow">→</div>
              <div className="timing-block">
                <strong>{new Date(flight.arrival.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</strong>
                <p>{flight.arrival.iataCode}</p>
              </div>
              <div className="duration">
                <p>Duration: {flight.duration}</p>
                <p>Non-stop</p>
              </div>
            </div>

            {/* Services */}
            <div className="services-cards">
              {flight.services && flight.services.length > 0 ? (
                flight.services.map((service, i) => (
                  <div className="service-card" key={i}>
                    {service.type === "Value" && <div className="badge">Best Value</div>}
                    <h4>{service.type}</h4>
                    <p>₹{service.price}</p>
                    <button className="book-btn">Get Enquiry</button>
                  </div>
                ))
              ) : (
                <p>No services available</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Flightresults;
