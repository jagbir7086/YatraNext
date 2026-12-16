import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchHotelsApi } from "../services/api";
import "../styles/hotels.css";

const Hotels = () => {
  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useState({
    destination: "Mumbai",
    checkin: "2026-08-12",
    checkout: "2026-08-22",
    adults: 2,
    children: 0,
    rooms: 1,
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearchParams((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const data = await searchHotelsApi(searchParams);
      setHotels(data);
    } catch (err) {
      console.error("Error fetching hotels:", err);
      setError(
        "Failed to fetch hotels. Please check if the backend server is reachable."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = (hotel) => {
    navigate("/bookingpage", {
      state: {
        hotel,
        searchParams,
      },
    });
  };

  const filteredHotels = hotels.filter((hotel) => {
    const name = hotel.name || hotel.hotelName || "";
    const address =
      typeof hotel.address === "string" ? hotel.address : hotel.location || "";
    const query = searchQuery.toLowerCase().trim();
    return (
      name.toLowerCase().includes(query) ||
      address.toLowerCase().includes(query)
    );
  });

  const formatPrice = (priceObj) => {
    if (!priceObj) return "N/A";
    if (typeof priceObj === "number" || typeof priceObj === "string")
      return priceObj;
    return priceObj.amount || priceObj.value || "N/A";
  };

  return (
    <div className="hotels-container">
      <div className="hotels-header">
        <h2>YatraNext Hotel Search</h2>
        <p>Find and book the best hotels at cheap prices</p>
      </div>

      <form className="search-form-card" onSubmit={handleSearch}>
        <div className="form-grid">
          <div className="form-group col-span-2">
            <label>Destination / City</label>
            <input
              type="text"
              name="destination"
              value={searchParams.destination}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Check-In Date</label>
            <input
              type="date"
              name="checkin"
              value={searchParams.checkin}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Check-Out Date</label>
            <input
              type="date"
              name="checkout"
              min={searchParams.checkin}
              value={searchParams.checkout}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Adults (12+ yrs)</label>
            <select
              name="adults"
              value={searchParams.adults}
              onChange={handleChange}
            >
              <option value="1">1 Adult</option>
              <option value="2">2 Adults</option>
              <option value="3">3 Adults</option>
              <option value="4">4 Adults</option>
            </select>
          </div>
          <div className="form-group">
            <label>Children (0-11 yrs)</label>
            <select
              name="children"
              value={searchParams.children}
              onChange={handleChange}
            >
              <option value="0">0 Children</option>
              <option value="1">1 Child</option>
              <option value="2">2 Children</option>
            </select>
          </div>
          <div className="form-group">
            <label>Rooms</label>
            <select
              name="rooms"
              value={searchParams.rooms}
              onChange={handleChange}
            >
              <option value="1">1 Room</option>
              <option value="2">2 Rooms</option>
              <option value="3">3 Rooms</option>
            </select>
          </div>
          <div className="form-group col-span-2">
            <button type="submit" className="search-btn" disabled={loading}>
              {loading ? "Searching..." : "🔍 Search Hotels"}
            </button>
          </div>
        </div>
      </form>

      {hotels.length > 0 && (
        <div className="filter-bar">
          <input
            type="text"
            placeholder="Filter results by hotel name (e.g. Taj, Hyatt)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="name-filter-input"
          />
        </div>
      )}

      {loading && (
        <div className="status-msg loading">Searching hotels for you...</div>
      )}
      {error && <div className="status-msg error">{error}</div>}

      <div className="hotels-grid">
        {!loading && filteredHotels.length > 0
          ? filteredHotels.map((hotel, i) => (
              <div key={hotel.id || i} className="hotel-card">
                <div className="hotel-card-image">
                  <img
                    src={
                      hotel.image ||
                      hotel.thumbnail ||
                      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"
                    }
                    alt={hotel.name || "Hotel"}
                  />
                </div>
                <div className="hotel-card-content">
                  <h3>{hotel.name || "Hotel Name Unavailable"}</h3>
                  <p className="hotel-address">
                    📍{" "}
                    {typeof hotel.address === "string"
                      ? hotel.address
                      : `${searchParams.destination}, India`}
                  </p>
                  <div className="hotel-card-footer">
                    <div className="hotel-price">
                      <span className="price-label">Price per night</span>
                      <span className="price-amount">
                        {hotel.price?.currency || "₹"}{" "}
                        {formatPrice(hotel.price)}
                      </span>
                    </div>
                    <button
                      className="book-btn"
                      onClick={() => handleBookNow(hotel)}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))
          : !loading && (
              <div className="no-hotels">
                {hotels.length === 0
                  ? "Select your destination and dates above to search hotels."
                  : `No hotel found matching "${searchQuery}".`}
              </div>
            )}
      </div>
    </div>
  );
};

export default Hotels;
