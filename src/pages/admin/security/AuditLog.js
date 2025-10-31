import React, { useEffect, useState } from "react";
import Sidebar from "../../../components/Sidebar";
import Topbar from "../../../components/Topbar";

export default function AuditLog() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const roleChange = localStorage.getItem("roles");
    const accessChange = localStorage.getItem("accessControl");

    const dummyLogs = [
      { time: "09:10 AM", action: "Admin viewed User Roles" },
      { time: "09:25 AM", action: "Admin updated Access Control" },
    ];

    if (roleChange) dummyLogs.push({ time: "Now", action: "Roles modified" });
    if (accessChange) dummyLogs.push({ time: "Now", action: "Access settings updated" });

    setLogs(dummyLogs);
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "230px", width: "100%", background: "#f9f9fb" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "30px" }}>
          <h2 style={{ color: "#1f3c88" }}>📜 Audit Log</h2>
          <div
            style={{
              background: "white",
              borderRadius: "10px",
              padding: "20px",
              marginTop: "20px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            {logs.map((log, i) => (
              <div key={i} style={{ borderBottom: "1px solid #eee", padding: "10px 0" }}>
                <strong>{log.action}</strong>
                <p style={{ color: "#666", fontSize: "14px" }}>{log.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
