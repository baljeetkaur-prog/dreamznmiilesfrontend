import React from "react";
import { Link } from "react-router-dom";
import "./Notfound.css";

const Notfound = () => {
  return (
    <div className="notfound-container">
      {/* Small icon */}
      <img
        src="/images/notfound.png"
        alt="Not Found Icon"
        className="notfound-icon"
      />

      {/* Content */}
      <div className="notfound-content">
        <h1>404</h1>
        <h2>Oops! Page Not Found</h2>
        <p>The page you're looking for doesn’t exist or has been moved.</p>
        <Link to="/" className="btn-home">
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default Notfound;
