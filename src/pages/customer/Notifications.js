import React from "react";
import CustomerSidebar from "../../components/CustomerSidebar";
import Topbar from "../../components/Topbar";

function Notifications() {
  const notifications = [
    { id: 1, message: "Your appointment with Priya is confirmed for 10:00 AM." },
    { id: 2, message: "20% off on spa services this weekend!" },
    { id: 3, message: "Reminder: Haircut booking tomorrow at 3:00 PM." },
  ];

  return (
    <div style={{ display: "flex" }}>
      <CustomerSidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          <h2 style={{ color: "#0a1d37" }}>🔔 Notifications</h2>
          <ul style={{ marginTop: "20px" }}>
            {notifications.map((n) => (
              <li
                key={n.id}
                style={{
                  backgroundColor: "white",
                  padding: "15px",
                  borderRadius: "10px",
                  marginBottom: "10px",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                  color: "#1f3c88",
                }}
              >
                {n.message}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Notifications;
