import React from "react";
import "./Thingtoknow.css";
import { FaGlobeEurope, FaMosque, FaPagelines, FaUmbrellaBeach } from "react-icons/fa";

const Thingstoknow = () => {
  const destinations = [
    {
      title: "Europe",
      places: "France, Switzerland, Italy, Germany, Spain",
      icon: <FaGlobeEurope />,
      img: "/images/europe-min.jpeg",
    },
    {
      title: "Middle East",
      places: "UAE, Saudi Arabia, Oman, Qatar",
      icon: <FaMosque />,
      img: "/images/middleeast-min.jpg",
    },
    {
      title: "Asia",
      places: "Thailand, Singapore, Malaysia, Maldives, Bali",
      icon: <FaPagelines />,
      img: "/images/asia-min.jpg",
    },
    {
      title: "Domestic India",
      places: "Goa, Kerala, Himachal, Rajasthan",
      icon: <FaUmbrellaBeach />,
      img: "/images/india-min.jpg",
    },
  ];

  return (
    <section className="homedestinations-section">
      <h2 className="section-title">Key Destinations</h2>
      <div className="dest-grid">
        {destinations.map((dest, index) => (
          <div key={index} className="dest-card">
            <img
              src={dest.img}
              alt={dest.title}
              loading="lazy"
              className="dest-img"
            />
            <div className="dest-overlay">
              <div className="dest-icon">{dest.icon}</div>
              <h3>{dest.title}</h3>
              <p>{dest.places}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Thingstoknow;
