import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  return (
    <div style={{
      background: "linear-gradient(135deg, #0a1d37, #b3d1f2)",
      height: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "white",
      flexDirection: "column"
    }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>
        Appointment & Booking System
      </h1>
      <button
        onClick={() => navigate("/login")}
        style={{
          backgroundColor: "#1f3c88",
          border: "none",
          color: "white",
          padding: "12px 30px",
          borderRadius: "25px",
          cursor: "pointer",
          fontSize: "1rem"
        }}>
        Continue →
      </button>
    </div>
  );
}
export default Home;
