import React from "react";
import './Footer.css'
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="ftco-footer ftco-footer-2 ftco-section">
      <div className="container">
        <div className="row mb-5">
          <div className="col-md">
            <div className="ftco-footer-widget mb-4">
                 <img 
      src="/images/blacklogo-removebg-preview.png" 
      alt="Dreamz n Miiles Logo" 
      className="mb-3" 
      style={{ maxWidth: "120px" }} 
    />
              <p>
               Turning every dream into a journey worth miles, filled with adventure and memories.
              </p>
{/* <ul className="ftco-footer-social list-unstyled mt-5 d-flex">
  <li className="mr-3">
    <a href="#" className="d-flex align-items-center justify-content-center">
      <i className="fab fa-twitter"></i>
    </a>
  </li>
  <li className="mr-3">
    <a href="#" className="d-flex align-items-center justify-content-center">
      <i className="fab fa-facebook-f"></i>
    </a>
  </li>
  <li>
    <a href="#" className="d-flex align-items-center justify-content-center">
      <i className="fab fa-instagram"></i>
    </a>
  </li>
</ul> */}



            </div>
          </div>

          <div className="col-md">
            <div className="ftco-footer-widget mb-4 ml-md-5">
              <h2 className="ftco-heading-2">Information</h2>
              <ul className="list-unstyled">
                <li><Link to="/bookingform" className="py-2 d-block">Enquire Now</Link></li>
                <li><Link to="/privacy-policy" className="py-2 d-block">Privacy Policy</Link></li>
                <li><Link to="/terms-conditions" className="py-2 d-block">Terms & Conditions</Link></li>
                <li><Link to="/refund-policy" className="py-2 d-block">Refund & Cancellation Policy</Link></li>
              </ul>
            </div>
          </div>

          {/* <div className="col-md">
            <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2">Experience</h2>
              <ul className="list-unstyled">
                <li><a href="#" className="py-2 d-block">Adventure</a></li>
                <li><a href="#" className="py-2 d-block">Hotel and Restaurant</a></li>
                <li><a href="#" className="py-2 d-block">Beach</a></li>
                <li><a href="#" className="py-2 d-block">Nature</a></li>
                <li><a href="#" className="py-2 d-block">Camping</a></li>
                <li><a href="#" className="py-2 d-block">Party</a></li>
              </ul>
            </div>
          </div> */}

          <div className="col-md">
            <div className="ftco-footer-widget mb-4">
              <h2 className="ftco-heading-2">Have a Questions?</h2>
              <div className="block-23 mb-3">
                <ul>
                  <li>
                    <span className="icon icon-map-marker" />
                    <span className="text">Divine city, Jhande Road, Near Aurobindo College, Ferozepur Road Ludhiana</span>
                  </li>
                  <li>
                    <a href="#">
                      <span className="icon icon-phone" />
                      <span className="text">+91-98777 97980</span>
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <span className="icon icon-envelope" />
                      <span className="text">info@dreamznmiiles.com, sales@dreamznmiiles.com</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-12 text-center">
            <p>
             Copyright &copy; Dreamznmiiles {new Date().getFullYear()} All rights reserved | Developed by{" "}
<a 
  href="https://socialsimba.com/" 
  target="_blank" 
  rel="noreferrer" 
  style={{ fontWeight: '500', color:'#000' }}
>
  Social Simba
</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
