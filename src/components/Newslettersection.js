import React from "react";
import "./Newslettersection.css";

const Newsletter = () => {
  return (
    <>
      {/* Background section */}
      <section className="newsletter-bg" style={{ backgroundImage: "url('/images/bg_1.jpg')" }}>
        <div className="overlay"></div>
      </section>

      {/* Newsletter form box that overlaps */}
      <div className="newsletter-box">
        <h2>Subscribe to our Newsletter</h2>
        <form className="subscribe-form">
          <input type="email" placeholder="Enter your email" />
          <input type="submit" value="Subscribe" />
        </form>
      </div>
    </>
  );
};

export default Newsletter;
