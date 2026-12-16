import React from "react";
import { Link } from "react-router-dom";

const CARDS = [
  { name: "Kashmir", path: "/destinations/kashmir", tag: "Domestic" },
  { name: "Kerala", path: "/destinations/kerela", tag: "Domestic" },
  { name: "Rajasthan", path: "/destinations/rajasthan", tag: "Domestic" },
  { name: "Goa", path: "/destinations/goa", tag: "Domestic" },
  { name: "Dubai", path: "/destinations/dubai", tag: "International" },
  { name: "Thailand", path: "/destinations/thailand", tag: "International" },
  { name: "Europe", path: "/destinations/europe", tag: "International" },
  { name: "Bali", path: "/destinations/bali", tag: "International" },
  { name: "Switzerland", path: "/destinations/switzerland", tag: "Trending" },
  { name: "Japan", path: "/destinations/japan", tag: "Trending" },
  { name: "Maldives", path: "/destinations/maldives", tag: "Trending" },
  { name: "Hillstation", path: "/destinations/hillstation", tag: "Theme" },
  { name: "Adventure", path: "/destinations/adventure", tag: "Theme" },
  { name: "Family Trips", path: "/destinations/familytrip", tag: "Theme" },
  { name: "Beach Holidays", path: "/destinations/beachholiday", tag: "Theme" },
];

const Destinations = ({ title = "Explore Destinations & Themes" }) => {
  return (
    <div style={{ maxWidth: "1100px", margin: "40px auto", padding: "0 20px" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "24px", color: "#1e293b" }}>
        {title}
      </h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {CARDS.map((card) => (
          <Link
            key={card.path}
            to={card.path}
            style={{
              display: "block",
              padding: "20px",
              borderRadius: "12px",
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
            }}
          >
            <span
              style={{
                fontSize: "12px",
                color: "#2563eb",
                fontWeight: 700,
                textTransform: "uppercase",
              }}
            >
              {card.tag}
            </span>
            <h3 style={{ marginTop: "8px", fontSize: "20px", color: "#0f172a" }}>
              {card.name}
            </h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Destinations;
