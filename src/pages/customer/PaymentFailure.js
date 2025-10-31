import React from "react";
import CustomerSidebar from "../../components/CustomerSidebar";
import Topbar from "../../components/Topbar";
import { useNavigate } from "react-router-dom";

export default function PaymentFailure() {
  const navigate = useNavigate();

  return (
    <div style={{ display: "flex" }}>
      <CustomerSidebar />
      <div style={{ marginLeft: "230px", width: "100%", background: "#f9f9fb" }}>
        <Topbar />

        <div
          style={{
            marginTop: "90px",
            padding: "40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <div
            style={{
              background: "#ffe6e6",
              borderRadius: "50%",
              width: "120px",
              height: "120px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
              animation: "pop 0.4s ease-out",
            }}
          >
            <span style={{ fontSize: "60px", color: "#d9534f" }}>✖</span>
          </div>

          <h2 style={{ color: "#0a1d37", marginTop: "25px" }}>Payment Failed!</h2>
          <p style={{ color: "#333", maxWidth: "500px", marginTop: "10px" }}>
            Oops! Your payment was not processed. Please try again to confirm your booking.
          </p>

          <div style={{ marginTop: "30px" }}>
            <button
              onClick={() => navigate("/customer/book")}
              style={{
                background: "#1f3c88",
                color: "white",
                border: "none",
                borderRadius: "8px",
                padding: "12px 25px",
                cursor: "pointer",
                fontSize: "1rem",
              }}
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
