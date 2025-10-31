import React from "react";
import CustomerSidebar from "../../components/CustomerSidebar";
import Topbar from "../../components/Topbar";
import { useNavigate } from "react-router-dom";

function PaymentPage() {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate("/customer/payment-success");
  };

  const handleFailure = () => {
    navigate("/customer/payment-failure");
  };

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
              background: "white",
              borderRadius: "20px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
              padding: "30px",
              maxWidth: "500px",
              width: "100%",
            }}
          >
            <h2 style={{ color: "#0a1d37", marginBottom: "10px" }}>💳 Payment</h2>
            <p style={{ color: "#555", fontSize: "0.95rem" }}>
              Review your details and complete the payment to confirm your appointment.
            </p>

            <div
              style={{
                marginTop: "25px",
                textAlign: "left",
                background: "#f0f4ff",
                padding: "15px 20px",
                borderRadius: "10px",
              }}
            >
              <p><b>Service:</b> Haircut & Styling</p>
              <p><b>Date:</b> 5 Nov 2025</p>
              <p><b>Time:</b> 10:30 AM</p>
              <p><b>Amount:</b> ₹1,200</p>
            </div>

            <form style={{ marginTop: "25px", textAlign: "left" }}>
              <label>Card Number:</label>
              <input
                type="text"
                placeholder="xxxx xxxx xxxx xxxx"
                style={inputStyle}
              />
              <div style={{ display: "flex", gap: "10px" }}>
                <div style={{ flex: 1 }}>
                  <label>Expiry Date:</label>
                  <input type="text" placeholder="MM/YY" style={inputStyle} />
                </div>
                <div style={{ flex: 1 }}>
                  <label>CVV:</label>
                  <input type="password" placeholder="***" style={inputStyle} />
                </div>
              </div>
            </form>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "30px",
              }}
            >
              <button onClick={handleFailure} style={cancelBtn}>
                ❌ Cancel Payment
              </button>
              <button onClick={handleSuccess} style={payBtn}>
                💳 Pay Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  marginTop: "5px",
  marginBottom: "15px",
};

const payBtn = {
  backgroundColor: "#1f3c88",
  color: "white",
  border: "none",
  borderRadius: "8px",
  padding: "12px 25px",
  cursor: "pointer",
  fontSize: "1rem",
};

const cancelBtn = {
  backgroundColor: "#ccc",
  color: "#000",
  border: "none",
  borderRadius: "8px",
  padding: "12px 25px",
  cursor: "pointer",
  fontSize: "1rem",
};

export default PaymentPage;
