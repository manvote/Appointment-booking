import React from "react";

function Card({ title, value }) {
  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "20px",
        borderRadius: "15px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        textAlign: "center",
        flex: "1",
        minWidth: "200px",
      }}
    >
      <h3 style={{ color: "#0a1d37", marginBottom: "10px" }}>{title}</h3>
      <h2 style={{ color: "#1f3c88" }}>{value}</h2>
    </div>
  );
}

export default Card;
