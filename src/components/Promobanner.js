import "./Promobanner.css";

const Promobanner = () => (
  <section className="exclusive-packages">
    <div className="package-card">
      <img src="/images/private-island.jpg" alt="Private Island Escape" className="package-image" />
      <h3>Private Island Escape</h3>
      <p className="package-description">
        Experience ultimate privacy and luxury with your own private island resort.
      </p>
      <p className="package-price">Starting at <span>$9,500</span> per person</p>
      <button className="book-btn" onClick={() => alert("Redirect to Private Island Escape booking")}>
        Book Now
      </button>
    </div>

    <div className="package-card">
      <img src="/images/honeymoon-special.jpg" alt="Romantic Honeymoon Special" className="package-image" />
      <h3>Romantic Honeymoon Special</h3>
      <p className="package-description">
        Tailored honeymoon packages with candlelit dinners and sunset cruises.
      </p>
      <p className="package-price">Save up to <span>25%</span> this season</p>
      <button className="book-btn" onClick={() => alert("Redirect to Honeymoon Special booking")}>
        Book Now
      </button>
    </div>

    <div className="package-card">
      <img src="/images/luxury-safari.jpg" alt="Luxury Safari Adventure" className="package-image" />
      <h3>Luxury Safari Adventure</h3>
      <p className="package-description">
        Explore the wild in style with guided tours and 5-star lodges.
      </p>
      <p className="package-price">Starting at <span>$7,200</span> per person</p>
      <button className="book-btn" onClick={() => alert("Redirect to Safari Adventure booking")}>
        Book Now
      </button>
    </div>
  </section>
);

export default Promobanner;
