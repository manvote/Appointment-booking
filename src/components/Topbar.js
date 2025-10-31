import React from "react";

function Topbar() {
  return (
    <div
      style={{
        width: "100%",
        backgroundColor: "#b3d1f2",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "fixed",
        top: 0,
        left: "250px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h3 style={{ color: "#0a1d37" }}>Dashboard</h3>
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        <span style={{ color: "#0a1d37", fontWeight: "bold" }}>Admin</span>
        <button
          style={{
            backgroundColor: "#1f3c88",
            color: "white",
            border: "none",
            borderRadius: "6px",
            padding: "6px 14px",
            cursor: "pointer",
          }}
          onClick={() => alert("Logged out!")}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Topbar;
