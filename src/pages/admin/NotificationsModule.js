import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";

export default function NotificationsModule() {
  const [activeTab, setActiveTab] = useState("settings");
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(false);
  const [template, setTemplate] = useState(
    "Hello {customer_name}, this is a reminder for your appointment at {time} on {date}. See you soon!"
  );

  const logs = [
    { id: 1, message: "Reminder sent to Anita Sharma", date: "2025-10-29 10:00 AM", type: "Email" },
    { id: 2, message: "Reminder sent to Ravi Kumar", date: "2025-10-28 6:00 PM", type: "SMS" },
  ];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "230px", width: "100%", background: "#f9f9fb" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "40px" }}>
          <h2 style={{ color: "#0a1d37" }}>🔔 Reminder & Notification Module</h2>
          <p style={{ color: "#555", marginBottom: "30px" }}>
            Manage notification settings, templates, and logs from one place.
          </p>

          {/* Tabs */}
          <div style={{ display: "flex", gap: "15px", marginBottom: "25px" }}>
            {["settings", "templates", "logs"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  background: activeTab === tab ? "#1f3c88" : "white",
                  color: activeTab === tab ? "white" : "#1f3c88",
                  border: "1px solid #1f3c88",
                  borderRadius: "8px",
                  padding: "10px 20px",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                {tab === "settings"
                  ? "⚙️ Settings"
                  : tab === "templates"
                  ? "📝 Templates"
                  : "📜 Logs"}
              </button>
            ))}
          </div>

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <div
              style={{
                background: "white",
                borderRadius: "12px",
                padding: "25px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                width: "450px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px",
                }}
              >
                <h4>Email Notifications</h4>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={emailEnabled}
                    onChange={() => setEmailEnabled(!emailEnabled)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <h4>SMS Notifications</h4>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={smsEnabled}
                    onChange={() => setSmsEnabled(!smsEnabled)}
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              <button
                style={{
                  marginTop: "30px",
                  background: "#1f3c88",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  padding: "12px 25px",
                  cursor: "pointer",
                }}
                onClick={() => alert("Settings Saved Successfully!")}
              >
                💾 Save Changes
              </button>
            </div>
          )}

          {/* Templates Tab */}
          {activeTab === "templates" && (
            <div
              style={{
                background: "white",
                borderRadius: "12px",
                padding: "25px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                maxWidth: "700px",
              }}
            >
              <textarea
                value={template}
                onChange={(e) => setTemplate(e.target.value)}
                style={{
                  width: "100%",
                  height: "200px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  padding: "15px",
                  fontSize: "1rem",
                }}
              ></textarea>

              <p style={{ fontSize: "0.9rem", color: "#777", marginTop: "10px" }}>
                Use placeholders like <b>{`{customer_name}`}</b>,{" "}
                <b>{`{date}`}</b>, and <b>{`{time}`}</b> to auto-fill details.
              </p>

              <button
                style={{
                  marginTop: "20px",
                  background: "#1f3c88",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  padding: "12px 25px",
                  cursor: "pointer",
                }}
                onClick={() => alert("Template Saved Successfully!")}
              >
                💾 Save Template
              </button>
            </div>
          )}

          {/* Logs Tab */}
          {activeTab === "logs" && (
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                marginTop: "25px",
                background: "white",
                borderRadius: "10px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            >
              <thead style={{ background: "#1f3c88", color: "white" }}>
                <tr>
                  <th style={{ padding: "15px" }}>#</th>
                  <th style={{ padding: "15px" }}>Message</th>
                  <th style={{ padding: "15px" }}>Date & Time</th>
                  <th style={{ padding: "15px" }}>Type</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.id} style={{ textAlign: "center", borderBottom: "1px solid #ddd" }}>
                    <td style={{ padding: "12px" }}>{log.id}</td>
                    <td style={{ padding: "12px" }}>{log.message}</td>
                    <td style={{ padding: "12px" }}>{log.date}</td>
                    <td style={{ padding: "12px" }}>{log.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

/* Add this CSS to your global stylesheet (index.css or App.css):
.switch {
  position: relative;
  display: inline-block;
  width: 50px;
  height: 25px;
}
.switch input { opacity: 0; width: 0; height: 0; }
.slider {
  position: absolute;
  cursor: pointer;
  top: 0; left: 0; right: 0; bottom: 0;
  background-color: #ccc;
  transition: .4s;
  border-radius: 25px;
}
.slider:before {
  position: absolute;
  content: "";
  height: 19px;
  width: 19px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: .4s;
  border-radius: 50%;
}
input:checked + .slider { background-color: #1f3c88; }
input:checked + .slider:before { transform: translateX(24px); }
*/
