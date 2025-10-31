import React, { useState, useEffect } from "react";
import Sidebar from "../../../components/Sidebar";
import Topbar from "../../../components/Topbar";

export default function AccessControl() {
  const [access, setAccess] = useState(() => {
    return (
      JSON.parse(localStorage.getItem("accessControl")) || {
        staffManagement: true,
        reports: true,
        payments: false,
      }
    );
  });

  useEffect(() => {
    localStorage.setItem("accessControl", JSON.stringify(access));
  }, [access]);

  const toggle = (key) => setAccess({ ...access, [key]: !access[key] });

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "230px", width: "100%", background: "#f9f9fb" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "30px" }}>
          <h2 style={{ color: "#1f3c88" }}>🛡️ Access Control Settings</h2>
          {Object.keys(access).map((key) => (
            <div
              key={key}
              style={{
                background: "white",
                borderRadius: "10px",
                padding: "15px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                marginTop: "15px",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span style={{ fontWeight: "bold" }}>{key}</span>
              <label>
                <input
                  type="checkbox"
                  checked={access[key]}
                  onChange={() => toggle(key)}
                />
                <span style={{ marginLeft: "10px" }}>
                  {access[key] ? "✅ Enabled" : "❌ Disabled"}
                </span>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
