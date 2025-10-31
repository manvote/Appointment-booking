import React from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";

export default function RefundCancellation() {
  const refundData = [
    {
      id: "R001",
      customer: "Anita Sharma",
      amount: "₹1200",
      date: "2025-10-28",
      status: "Refunded",
    },
    {
      id: "R002",
      customer: "Ravi Kumar",
      amount: "₹800",
      date: "2025-10-27",
      status: "Pending",
    },
  ];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "230px", width: "100%", background: "#f9f9fb" }}>
        <Topbar />

        <div style={{ marginTop: "90px", padding: "40px" }}>
          <h2 style={{ color: "#0a1d37" }}>💰 Refund & Cancellation Management</h2>
          <p style={{ color: "#555", marginTop: "8px" }}>
            Manage all refunds and cancellations with real-time status updates.
          </p>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginTop: "30px",
              background: "white",
              borderRadius: "10px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <thead style={{ background: "#1f3c88", color: "white" }}>
              <tr>
                <th style={{ padding: "15px" }}>Refund ID</th>
                <th style={{ padding: "15px" }}>Customer</th>
                <th style={{ padding: "15px" }}>Amount</th>
                <th style={{ padding: "15px" }}>Date</th>
                <th style={{ padding: "15px" }}>Status</th>
                <th style={{ padding: "15px" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {refundData.map((item) => (
                <tr
                  key={item.id}
                  style={{
                    textAlign: "center",
                    borderBottom: "1px solid #ddd",
                    background:
                      item.status === "Pending" ? "#fff6e6" : "transparent",
                  }}
                >
                  <td style={{ padding: "12px" }}>{item.id}</td>
                  <td style={{ padding: "12px" }}>{item.customer}</td>
                  <td style={{ padding: "12px" }}>{item.amount}</td>
                  <td style={{ padding: "12px" }}>{item.date}</td>
                  <td
                    style={{
                      padding: "12px",
                      color:
                        item.status === "Pending" ? "#ff9800" : "#28a745",
                      fontWeight: "600",
                    }}
                  >
                    {item.status}
                  </td>
                  <td style={{ padding: "12px" }}>
                    {item.status === "Pending" ? (
                      <button
                        style={{
                          background: "#1f3c88",
                          color: "white",
                          border: "none",
                          borderRadius: "6px",
                          padding: "8px 15px",
                          cursor: "pointer",
                        }}
                        onClick={() => alert("Refund Approved Successfully!")}
                      >
                        Approve
                      </button>
                    ) : (
                      <span style={{ color: "#999" }}>—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
