import React from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import { useNavigate } from "react-router-dom";

export default function InvoicePage() {
  const navigate = useNavigate();

  const invoice = {
    id: "INV-1025",
    customer: "Anita Sharma",
    service: "Hair Spa & Massage",
    staff: "Ravi Kumar",
    date: "2025-10-29",
    time: "10:00 AM",
    amount: "₹1,200.00",
    paymentMethod: "Credit Card",
    status: "Paid",
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "230px", width: "100%", background: "#f9f9fb" }}>
        <Topbar />

        <div
          style={{
            marginTop: "90px",
            padding: "40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: "16px",
              boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
              width: "90%",
              maxWidth: "700px",
              padding: "40px",
              textAlign: "center",
            }}
          >
            <h2 style={{ color: "#0a1d37" }}>🧾 Invoice</h2>
            <p style={{ color: "#777", marginBottom: "25px" }}>
              Booking Payment Summary
            </p>

            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                marginBottom: "25px",
              }}
            >
              <tbody>
                <tr>
                  <td style={{ padding: "10px", color: "#333" }}>Invoice ID:</td>
                  <td style={{ padding: "10px" }}>{invoice.id}</td>
                </tr>
                <tr>
                  <td style={{ padding: "10px", color: "#333" }}>Customer:</td>
                  <td style={{ padding: "10px" }}>{invoice.customer}</td>
                </tr>
                <tr>
                  <td style={{ padding: "10px", color: "#333" }}>Service:</td>
                  <td style={{ padding: "10px" }}>{invoice.service}</td>
                </tr>
                <tr>
                  <td style={{ padding: "10px", color: "#333" }}>Staff:</td>
                  <td style={{ padding: "10px" }}>{invoice.staff}</td>
                </tr>
                <tr>
                  <td style={{ padding: "10px", color: "#333" }}>Date & Time:</td>
                  <td style={{ padding: "10px" }}>
                    {invoice.date} — {invoice.time}
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: "10px", color: "#333" }}>
                    Payment Method:
                  </td>
                  <td style={{ padding: "10px" }}>{invoice.paymentMethod}</td>
                </tr>
                <tr>
                  <td style={{ padding: "10px", color: "#333" }}>Amount:</td>
                  <td style={{ padding: "10px", fontWeight: "bold" }}>
                    {invoice.amount}
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: "10px", color: "#333" }}>Status:</td>
                  <td
                    style={{
                      padding: "10px",
                      color: invoice.status === "Paid" ? "#28a745" : "#ff9800",
                      fontWeight: "600",
                    }}
                  >
                    {invoice.status}
                  </td>
                </tr>
              </tbody>
            </table>

            <div style={{ display: "flex", justifyContent: "center", gap: "15px" }}>
              <button
                onClick={() => alert("Downloading PDF (dummy)...")}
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
                ⬇️ Download Invoice (PDF)
              </button>

              <button
                onClick={() => navigate("/customer/dashboard")}
                style={{
                  background: "#b3d1f2",
                  color: "#0a1d37",
                  border: "none",
                  borderRadius: "8px",
                  padding: "12px 25px",
                  cursor: "pointer",
                  fontSize: "1rem",
                }}
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
