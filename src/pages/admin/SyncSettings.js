import React from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";

export default function SyncSettings() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          <h2 style={{ color: "#0a1d37" }}>🔄 Calendar Sync Settings</h2>
          <p style={{ color: "#333" }}>
            Here you can simulate connecting Google, Outlook, or Apple Calendar accounts.
          </p>
          <button
            style={{
              background: "#1f3c88",
              color: "white",
              border: "none",
              borderRadius: "8px",
              padding: "10px 20px",
              cursor: "pointer",
              marginTop: "20px"
            }}
          >
            Connect Google Calendar
          </button>
        </div>
      </div>
    </div>
  );
}
