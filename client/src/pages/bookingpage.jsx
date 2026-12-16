import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { createBookingApi } from "../services/api";
import "../styles/bookingpage.css";

const BookingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const hotel = location.state?.hotel;
  const searchParams = location.state?.searchParams;

  const [guestInfo, setGuestInfo] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });

  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (!hotel) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h2>No Hotel Selected!</h2>
        <button
          onClick={() => navigate("/hotels")}
          style={{ padding: "10px 20px", marginTop: "10px", cursor: "pointer" }}
        >
          Go Back to Hotel Search
        </button>
      </div>
    );
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setGuestInfo((prev) => ({ ...prev, [name]: value }));
  };

  const getNumericAmount = (priceObj) => {
    if (!priceObj) return 0;
    if (typeof priceObj === "number") return priceObj;
    return Number(priceObj.amount || priceObj.value || 0);
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await createBookingApi({
        bookingType: "hotel",
        hotelName: hotel.name,
        destination: searchParams?.destination || hotel.address || "India",
        checkin: searchParams?.checkin || "",
        checkout: searchParams?.checkout || "",
        adults: Number(searchParams?.adults) || 2,
        rooms: Number(searchParams?.rooms) || 1,
        guestName: guestInfo.fullName,
        guestEmail: guestInfo.email,
        guestPhone: guestInfo.phone,
        totalAmount: getNumericAmount(hotel.price),
        currency: hotel.price?.currency || "INR",
      });
      setBookingSuccess(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not save booking. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const formatPrice = (priceObj) => {
    if (!priceObj) return "N/A";
    if (typeof priceObj === "number" || typeof priceObj === "string")
      return priceObj;
    return priceObj.amount || priceObj.value || "N/A";
  };

  return (
    <div className="booking-container">
      <h2>Complete Your Booking</h2>

      {bookingSuccess ? (
        <div className="booking-success-card">
          🎉 <h3>Booking Confirmed!</h3>
          <p>
            Thank you, <strong>{guestInfo.fullName}</strong>. Your reservation
            at <strong>{hotel.name}</strong> has been saved.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginTop: "16px" }}>
            {isAuthenticated && (
              <button onClick={() => navigate("/dashboard")} className="home-btn">
                View My Bookings
              </button>
            )}
            <button onClick={() => navigate("/")} className="home-btn">
              Go to Home
            </button>
          </div>
        </div>
      ) : (
        <div className="booking-layout">
          <div className="hotel-summary-card">
            <img
              src={
                hotel.image ||
                "https://images.unsplash.com/photo-1566073771259-6a8506099945"
              }
              alt={hotel.name}
            />
            <div className="summary-details">
              <h3>{hotel.name}</h3>
              <p>
                📍 {typeof hotel.address === "string" ? hotel.address : "India"}
              </p>
              <hr />
              <div className="booking-dates">
                <p>
                  <strong>Check-In:</strong> {searchParams?.checkin}
                </p>
                <p>
                  <strong>Check-Out:</strong> {searchParams?.checkout}
                </p>
                <p>
                  <strong>Guests:</strong> {searchParams?.adults} Adults,{" "}
                  {searchParams?.rooms} Room(s)
                </p>
              </div>
              <div className="total-price">
                <span>Total Amount:</span>
                <strong>
                  {hotel.price?.currency || "₹"} {formatPrice(hotel.price)}
                </strong>
              </div>
            </div>
          </div>

          <form className="guest-form" onSubmit={handleBookingSubmit}>
            <h3>Guest Information</h3>
            {error && (
              <p style={{ color: "#dc2626", marginBottom: "10px" }}>{error}</p>
            )}
            <div className="form-field">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={guestInfo.fullName}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                required
              />
            </div>
            <div className="form-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={guestInfo.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                required
              />
            </div>
            <div className="form-field">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={guestInfo.phone}
                onChange={handleInputChange}
                placeholder="Enter your phone number"
                required
              />
            </div>
            <button type="submit" className="confirm-btn" disabled={submitting}>
              {submitting ? "Confirming..." : "Confirm & Pay"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default BookingPage;
