import React from "react";

const Loader = () => {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <p style={{ fontSize: "18px", color: "#2563eb", fontWeight: 600 }}>
        Loading YatraNext...
      </p>
    </div>
  );
};

export default Loader;
