import React from "react";
import { Link } from "react-router-dom";

const Hotelcard = ({ id, image, price, perPerson, title, reviews = 0 }) => {
  const displayPrice = `$${Number(price.replace(/[^0-9.-]+/g, "")) || 0}`;

  return (
    <Link
      to={`/hotels/${id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className="project">
        <div className="img">
          <img src={image || "/images/default-hotel.jpg"} alt={title} className="img-fluid" />
          <div className="location-badge">
            <i className="fas fa-map-marker-alt"></i> {title}
          </div>
        </div>
        <div className="text">
          <h4 className="price">{displayPrice}</h4>
          <span>{perPerson} PER PERSON</span>
          <h3>{title}</h3>
          <div className="star d-flex clearfix">
            <div className="mr-auto float-left">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="ion-ios-star"></span>
              ))}
            </div>
            <div className="float-right">
              <span className="rate">({reviews})</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Hotelcard;
