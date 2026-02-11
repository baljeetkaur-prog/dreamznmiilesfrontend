import React, { useState, useEffect } from "react";
import axios from "axios";
import './Bestplaces.css';
import { Link } from "react-router-dom";

const Bestplaces = ({ searchResults }) => {
  const [defaultDestinations, setDefaultDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const API = process.env.REACT_APP_APIURL;

  useEffect(() => {
    const fetchDestinations = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${API}/api/admin/packages`);
        const data = res.data.map(pkg => ({
          id: pkg._id,
          image: pkg.thumbnail || (pkg.images && pkg.images[0]) || "/images/placeholder.jpg",
          price: pkg.price ? `INR ${pkg.price.toLocaleString("en-IN")}/-` : "INR 0/-",
          days: pkg.days ? `${pkg.days} Days` : "0 Days",
          title: pkg.title || "Untitled",
          ratingCount: pkg.ratingCount || 0,
        }));
        setDefaultDestinations(data.slice(0, 8));
      } catch (err) {
        console.error(err);
        alert("Failed to fetch destinations");
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, [API]);

  // Determine what to display
  let displayedDestinations = defaultDestinations;
  let noPackagesMessage = false;

  if (searchResults !== null) { // only process if a search was performed
    if (searchResults.length > 0) {
      displayedDestinations = searchResults.map(pkg => ({
        id: pkg._id,
        image: pkg.thumbnail || (pkg.images && pkg.images[0]) || "/images/placeholder.jpg",
        price: pkg.price ? `INR ${pkg.price.toLocaleString("en-IN")}/-` : "INR 0/-",
        days: pkg.days ? `${pkg.days} Days Tour` : "0 Days",
        title: pkg.title || "Untitled",
        ratingCount: pkg.ratingCount || 0,
      }));
    } else {
      displayedDestinations = [];
      noPackagesMessage = true;
    }
  }

  const createSlug = (title) => {
    return title
      ?.toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  // Skeleton loader component
  const BestplaceSkeleton = () => (
    <div className="col-md-6 col-lg-3 mb-4">
      <div className="project skeleton-card">
        <div className="skeleton-thumbnail"></div>
        <div className="skeleton-text skeleton-title"></div>
        <div className="skeleton-text skeleton-days"></div>
        <div className="skeleton-text skeleton-price"></div>
      </div>
    </div>
  );

  return (
    <section className="bestplacessection">
      <div className="container">
        <div className="row justify-content-center pb-5">
          <div className="col-md-12 heading-section text-center">
            <h2 className="mb-4">Experience Dubai Like Never Before</h2>
            <p>From golden deserts to glittering skylines, your unforgettable journey begins here.</p>
          </div>
        </div>

        <div className="row">
          {loading ? (
            Array.from({ length: 8 }).map((_, idx) => <BestplaceSkeleton key={idx} />)
          ) : displayedDestinations.length > 0 ? (
            displayedDestinations.map((place, index) => (
              <div key={place.id || index} className="col-md-6 col-lg-3 mb-4">
                <div className="project">
                  <Link to={`/destination/${createSlug(place.title)}`} className="card-link">
                    <div className="img">
                      <img src={place.image} alt={place.title} className="img-fluid" />
                      <div className="location-badge">
                        <i className="fas fa-map-marker-alt"></i> {place.title}
                      </div>
                    </div>
                    <div className="text">
                      <h4 className="price">{place.price}</h4>
                      <span>{place.days}</span>
                      <h3>{place.title}</h3>
                      <div className="star d-flex clearfix">
                        <div className="mr-auto float-left">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className="ion-ios-star"></span>
                          ))}
                        </div>
                        <div className="float-right">
                          {place.ratingCount > 0 && (
                            <span className="rate">
                              <a href="#">({place.ratingCount})</a>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            ))
          ) : (
            noPackagesMessage && (
              <div className="col-12 d-flex justify-content-center align-items-center no-packages-wrapper">
                <p className="no-packages-message">No packages found for your search.</p>
              </div>
            )
          )}
        </div>

        {searchResults === null && (
          <div className="row justify-content-center">
            <div className="col-auto see-all-link-wrapper">
              <Link to="destinations" className="see-all-link">
                See All Locations <span className="arrow">→</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Bestplaces;
