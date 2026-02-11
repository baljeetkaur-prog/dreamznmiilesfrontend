import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Hotelandrestaurant.css";
import { Link, useNavigate } from "react-router-dom";

const Hotelandrestaurant = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true); // loader state
  const API = process.env.REACT_APP_APIURL || "http://localhost:9000";
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHotels = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${API}/api/admin/hotels`);
        const data = res.data.map((hotel) => ({
          id: hotel._id,
          image:
            hotel.images && hotel.images.length > 0
              ? hotel.images[0]
              : "/images/default-hotel.jpg",
          price: hotel.price || "$0",
          perPerson: hotel.perPerson || "",
          title: hotel.title || "Untitled Hotel",
          reviews: hotel.reviews || 0,
        }));
        setHotels(data.slice(0, 6));
      } catch (err) {
        console.error("Failed to fetch hotels:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchHotels();
  }, [API]);

  return (
    <section className="hotelftco-section">
      <div className="container">
        <div className="row justify-content-center pb-5">
          <div className="col-md-12 heading-section text-center">
            <h2 className="mb-4">Hotels &amp; Fine Dining</h2>
            <p>
              Stay in world-class hotels and indulge in exquisite cuisines that define Dubai’s luxury.
            </p>
          </div>
        </div>

        {loading ? (
          // Loader
          <div className="hotel-loader">
            <div className="spinner"></div>
          </div>
        ) : (
          <div className="row">
            {hotels.map((hotel, index) => (
              <div key={hotel.id || index} className="col-md-6 col-lg-4">
                <div
                  className="project"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate(`/hotels/${hotel.id}`)}
                >
                  <div className="img image-overlay-container">
                    <img
                      src={hotel.image}
                      alt={hotel.title}
                      className="img-fluid"
                    />
                    <div className="image-overlay-title">
                      <h3>{hotel.title}</h3>
                    </div>
                  </div>

                  <div className="text">
                    <h4 className="price">{hotel.price}</h4>
                    <span className="per-person">{hotel.perPerson} PER PERSON</span>
                    <h3>{hotel.title}</h3>
                    <div className="star d-flex clearfix">
                      <div className="mr-auto float-left">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="ion-ios-star"></span>
                        ))}
                      </div>
                      <div className="float-right">
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="see-all-hotels">
          <Link to="/hotels" className="hotelsee-all-link">
            See All Hotels <span className="hotelarrow">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hotelandrestaurant;
