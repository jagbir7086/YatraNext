import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { updateProfileApi } from "../api/auth";
import { cancelBookingApi, getMyBookingsApi } from "../services/api";
import "../styles/dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, setUser, logout } = useAuth();

  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    city: user?.city || "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [profileMsg, setProfileMsg] = useState("");
  const [bookings, setBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(true);

  useEffect(() => {
    if (user) {
      setProfile({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        city: user.city || "",
      });
    }
  }, [user]);

  useEffect(() => {
    let active = true;
    const fetchBookings = async () => {
      try {
        const list = await getMyBookingsApi();
        if (active) setBookings(list);
      } catch (err) {
        console.error("Failed to fetch bookings:", err);
      } finally {
        if (active) setBookingsLoading(false);
      }
    };
    fetchBookings();
    return () => {
      active = false;
    };
  }, []);

  const handleChange = (e) => {
    setProfile((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    setSaving(true);
    setProfileMsg("");
    try {
      const data = await updateProfileApi(profile);
      setUser(data.user);
      setIsEditing(false);
      setProfileMsg("Profile updated!");
    } catch (err) {
      setProfileMsg(err.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    try {
      const data = await cancelBookingApi(bookingId);
      setBookings((prev) =>
        prev.map((item) => (item._id === bookingId ? data.booking : item))
      );
    } catch (err) {
      console.error("Cancel booking error:", err);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="dashboard">
      <div className="dashboard-left">
        <h2>My Profile</h2>
        {profileMsg && (
          <p style={{ marginBottom: "10px", fontWeight: 600 }}>{profileMsg}</p>
        )}
        {isEditing ? (
          <>
            <input
              name="name"
              placeholder="Full Name"
              value={profile.name}
              onChange={handleChange}
            />
            <input
              name="email"
              placeholder="Email"
              value={profile.email}
              onChange={handleChange}
            />
            <input
              name="phone"
              placeholder="Phone"
              value={profile.phone}
              onChange={handleChange}
            />
            <input
              name="city"
              placeholder="City"
              value={profile.city}
              onChange={handleChange}
            />
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={handleSave} disabled={saving}>
                {saving ? "Saving..." : "Save"}
              </button>
              <button type="button" onClick={() => setIsEditing(false)}>
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <p>
              <b>Name:</b> {profile.name || "—"}
            </p>
            <p>
              <b>Email:</b> {profile.email || "—"}
            </p>
            <p>
              <b>Phone:</b> {profile.phone || "Not added"}
            </p>
            <p>
              <b>City:</b> {profile.city || "Not added"}
            </p>
            <div style={{ display: "flex", gap: "10px", marginTop: "12px" }}>
              <button onClick={() => setIsEditing(true)}>Edit Profile</button>
              <button onClick={handleLogout}>Logout</button>
            </div>
          </>
        )}
      </div>

      <div className="dashboard-right">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <h2 style={{ marginBottom: 0 }}>My Bookings</h2>
          <button
            onClick={() => navigate("/hotels")}
            style={{
              padding: "10px 18px",
              borderRadius: "8px",
              border: "none",
              background: "#2563eb",
              color: "#fff",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            + Book New Stay
          </button>
        </div>

        {bookingsLoading ? (
          <p>Loading your bookings...</p>
        ) : bookings.length === 0 ? (
          <p style={{ color: "#64748b" }}>
            No bookings yet. Explore hotels or packages to book your next trip!
          </p>
        ) : (
          <ul>
            {bookings.map((booking) => (
              <li
                key={booking._id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <strong>
                    {booking.hotelName || `${booking.destination} Trip`}
                  </strong>{" "}
                  — {booking.destination}
                  <div style={{ fontSize: "14px", color: "#64748b" }}>
                    {booking.checkin ? `Check-in: ${booking.checkin}` : "Custom dates"}
                    {booking.checkout ? ` | Check-out: ${booking.checkout}` : ""}
                    {" | "}
                    Amount: {booking.currency || "INR"} {booking.totalAmount}
                    {" | "}
                    Status:{" "}
                    <span
                      style={{
                        color:
                          booking.status === "cancelled" ? "#dc2626" : "#16a34a",
                        fontWeight: 600,
                      }}
                    >
                      {booking.status}
                    </span>
                  </div>
                </div>
                {booking.status !== "cancelled" && (
                  <button
                    onClick={() => handleCancelBooking(booking._id)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: "6px",
                      border: "1px solid #dc2626",
                      background: "transparent",
                      color: "#dc2626",
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    Cancel
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
