import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import "../styles/Navbar.css";

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" style={{ alignItems: "center" }}>
          <img
            src="/yatranext.svg"
            alt="YatraNext Logo"
            style={{ width: "auto", height: "44px" }}
          />
        </Link>

        <ul className="navbar-menu">
          <li className="mega-dropdown">
            <Link to="/destinations" className="navbar-link">
              Destinations <i className="ri-arrow-down-s-line"></i>
            </Link>
            <div className="mega-menu">
              <div className="mega-menu-content">
                <div className="mega-column">
                  <h3>National (Domestic)</h3>
                  <Link to="/destinations/kashmir">Kashmir</Link>
                  <Link to="/destinations/kerela">Kerala</Link>
                  <Link to="/destinations/rajasthan">Rajasthan</Link>
                  <Link to="/destinations/goa">Goa</Link>
                </div>
                <div className="mega-column">
                  <h3>International</h3>
                  <Link to="/destinations/dubai">Dubai</Link>
                  <Link to="/destinations/thailand">Thailand</Link>
                  <Link to="/destinations/europe">Europe</Link>
                  <Link to="/destinations/bali">Bali</Link>
                </div>
                <div className="mega-column trending">
                  <h3>Trending Now</h3>
                  <Link to="/destinations/switzerland">Switzerland 🏔️</Link>
                  <Link to="/destinations/japan">Japan 🌸</Link>
                  <Link to="/destinations/maldives">Maldives 🏝️</Link>
                </div>
              </div>
            </div>
          </li>

          <li className="dropdown">
            <Link to="/themes" className="navbar-link">
              Themes <i className="ri-arrow-down-s-line"></i>
            </Link>
            <div className="dropdown-menu">
              <Link to="/destinations/hillstation" className="dropdown-item">
                Hillstation
              </Link>
              <Link to="/destinations/adventure" className="dropdown-item">
                Adventure
              </Link>
              <Link to="/destinations/familytrip" className="dropdown-item">
                Family Trips
              </Link>
              <Link to="/destinations/beachholiday" className="dropdown-item">
                Beach Holidays
              </Link>
            </div>
          </li>

          <li>
            <Link to="/hotels" className="navbar-link">
              Hotels
            </Link>
          </li>
          <li>
            <Link to="/blogs" className="navbar-link">
              Blogs
            </Link>
          </li>
          <li>
            <Link to="/careers" className="navbar-link">
              Careers
            </Link>
          </li>
          <li>
            <Link to="/contact" className="navbar-link">
              Contact
            </Link>
          </li>

          {isAuthenticated ? (
            <>
              <li>
                <Link to="/dashboard" className="navbar-link">
                  {user?.name?.split(" ")[0] || "Dashboard"}
                </Link>
              </li>
              <li>
                <button
                  onClick={handleLogout}
                  className="navbar-button"
                  type="button"
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/register" className="navbar-link">
                  Register
                </Link>
              </li>
              <li>
                <Link to="/login" className="navbar-link">
                  Login
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
