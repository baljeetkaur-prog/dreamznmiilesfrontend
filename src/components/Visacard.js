// Visacard.js
import React from "react";
import { Link } from "react-router-dom";
import './Destinationscard.css';

const Visacard = ({ id, name, image, visaType, validity, processingTime, rating = 5, ratingCount, onImageClick }) => {
  return (
    <Link to={`/visa/${id}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div className="project">
        <div className="img">
      <img
  src={image || "/images/placeholder.jpg"}
  alt={name}
  className="img-fluid"
  onClick={() => onImageClick(image)}
  loading="lazy"
/>
       
        </div>
        <div className="text">
           <h4 className="price">{validity ? validity.split("(")[0].trim() : ""}</h4>
          <div className="details-left">
            <span className="days">PT: {processingTime}</span>
            <h3 className="title">{name}</h3>
          </div>
          <div className="star d-flex clearfix">
            <div className="mr-auto float-left">
              {[...Array(rating)].map((_, i) => <span key={i} className="ion-ios-star"></span>)}
            </div>
            <div className="float-right">
              {ratingCount > 0 && <span className="rate">({ratingCount})</span>}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Visacard;
