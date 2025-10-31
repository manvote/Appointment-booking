import React, { useEffect, useState } from "react";
import CustomerSidebar from "../../components/CustomerSidebar";
import Topbar from "../../components/Topbar";
import { useNavigate } from "react-router-dom";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(saved);
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <CustomerSidebar />
      <div style={{ marginLeft: "230px", width: "100%", background: "#f9f9fb" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          <h2 style={{ color: "#0a1d37" }}>📖 My Bookings</h2>

          {bookings.length === 0 ? (
            <p style={{ marginTop: "20px" }}>No bookings yet.</p>
          ) : (
            <div style={{ display: "grid", gap: "20px", marginTop: "25px" }}>
              {bookings.map((b, i) => (
                <div
                  key={i}
                  style={{
                    background: "white",
                    borderRadius: "10px",
                    padding: "20px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                >
                  <h3 style={{ color: "#1f3c88" }}>{b.service}</h3>
                  <p>
                    <b>Date:</b> {b.date} <br />
                    <b>Time:</b> {b.time} <br />
                    <b>Staff:</b> {b.staff || "Not specified"} <br />
                    <b>Status:</b> Confirmed ✅
                  </p>
                  <div style={{ marginTop: "10px" }}>
                    <button
                      style={btn}
                      onClick={() => navigate("/customer/reschedule")}
                    >
                      Reschedule / Cancel
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const btn = {
  backgroundColor: "#1f3c88",
  color: "white",
  border: "none",
  borderRadius: "8px",
  padding: "10px 20px",
  cursor: "pointer",
};

export default MyBookings;
