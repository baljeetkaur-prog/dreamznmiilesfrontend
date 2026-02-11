import { Link } from "react-router-dom";

const Destinationcard = ({ slug, thumbnail, price, days, title, ratingCount, rating = 5 }) => {
  const displayPrice = `INR ${Number(price).toLocaleString("en-IN")}/-`;

  return (
    <Link
      to={`/destination/${slug}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className="project">
        <div className="img">
          <img
            src={thumbnail || "/images/placeholder.jpg"}
            alt={title}
            className="img-fluid"
          />
          <div className="location-badge">
            <i className="fas fa-map-marker-alt"></i> {title}
          </div>
        </div>
        <div className="text">
          <h4 className="price">{displayPrice}</h4>
          <div className="details-left">
            <span className="days">{days}</span>
            <h3 className="title">{title}</h3>
          </div>
          <div className="star d-flex clearfix">
            <div className="mr-auto float-left">
              {[...Array(rating)].map((_, i) => (
                <span key={i} className="ion-ios-star"></span>
              ))}
            </div>
            <div className="float-right">
              {ratingCount > 0 && (
                <span className="rate">
                  <a href="#">({ratingCount})</a>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Destinationcard;
