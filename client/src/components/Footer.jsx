import React from "react";
import { Link } from "react-router-dom";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About YatraNext</h3>
            <p>
              Your trusted travel partner for amazing journeys across India and
              beyond.
            </p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <p>
              <Link to="/">Home</Link>
            </p>
            <p>
              <Link to="/hotels">Search Hotels</Link>
            </p>
            <p>
              <Link to="/booking">Book Now</Link>
            </p>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <p>Email: info@yatranext.com</p>
            <p>Phone: +91 98765 43210</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 YatraNext. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
