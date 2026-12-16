import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { createBookingApi } from "../services/api";
import "../styles/bookingpage.css";

const Booking = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [formData, setFormData] = useState({
    destination: "",
    date: "",
    travelers: 1,
    name: user?.name || "",
    email: user?.email || "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const estimatedTotal = Math.max(1, Number(formData.travelers) || 1) * 15000;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await createBookingApi({
        bookingType: "package",
        hotelName: `${formData.destination.toUpperCase()} Holiday Package`,
        destination: formData.destination,
        checkin: formData.date,
        adults: Number(formData.travelers) || 1,
        rooms: 1,
        guestName: formData.name,
        guestEmail: formData.email,
        totalAmount: estimatedTotal,
        currency: "INR",
      });
      setConfirmed(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Booking failed. Please check your details and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="booking-container">
      <h2>Book Your Dream Trip</h2>

      {confirmed ? (
        <div className="booking-success-card">
          🎉 <h3>Trip Booking Confirmed!</h3>
          <p>
            Thank you, <strong>{formData.name}</strong>. Your trip request to{" "}
            <strong style={{ textTransform: "capitalize" }}>
              {formData.destination}
            </strong>{" "}
            on <strong>{formData.date}</strong> has been confirmed!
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
              src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80"
              alt="Trip Package"
            />
            <div className="summary-details">
              <h3>Booking Summary</h3>
              <hr />
              <div className="booking-dates">
                <p>
                  <strong>Destination:</strong>{" "}
                  <span style={{ textTransform: "capitalize" }}>
                    {formData.destination || "Not selected"}
                  </span>
                </p>
                <p>
                  <strong>Travel Date:</strong> {formData.date || "---"}
                </p>
                <p>
                  <strong>Travelers:</strong> {formData.travelers}
                </p>
              </div>
              <div className="total-price">
                <span>Estimated Total:</span>
                <strong>₹ {estimatedTotal.toLocaleString("en-IN")}</strong>
              </div>
            </div>
          </div>

          <form className="guest-form" onSubmit={handleSubmit}>
            <h3>Traveler Details</h3>
            {error && (
              <p style={{ color: "#dc2626", marginBottom: "10px" }}>{error}</p>
            )}
            <div className="form-field">
              <label>Destination</label>
              <select
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                required
                style={{ padding: "10px", borderRadius: "6px", border: "1px solid #cbd5e1" }}
              >
                <option value="">Select Destination</option>
                <option value="kashmir">Kashmir (Domestic)</option>
                <option value="goa">Goa (Domestic)</option>
                <option value="kerala">Kerala (Domestic)</option>
                <option value="rajasthan">Rajasthan (Domestic)</option>
                <option value="dubai">Dubai (International)</option>
                <option value="thailand">Thailand (International)</option>
                <option value="bali">Bali (International)</option>
                <option value="switzerland">Switzerland (International)</option>
                <option value="japan">Japan (International)</option>
                <option value="maldives">Maldives (International)</option>
              </select>
            </div>
            <div className="form-field">
              <label>Travel Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field">
              <label>Number of Travelers</label>
              <input
                type="number"
                name="travelers"
                min="1"
                value={formData.travelers}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                placeholder="Enter your full name"
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                placeholder="Enter your email"
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="confirm-btn" disabled={submitting}>
              {submitting ? "Booking..." : "Confirm & Pay Now"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Booking;
