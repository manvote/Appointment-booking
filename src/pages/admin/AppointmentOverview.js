import React from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";

export default function AppointmentOverview() {
  const appointments = [
    { id: 1, staff: "Anita", service: "Haircut", date: "2025-10-29", time: "10:00 AM", color: "#a3d2ca" },
    { id: 2, staff: "Ravi", service: "Massage", date: "2025-10-29", time: "12:00 PM", color: "#f7d794" },
  ];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          <h2 style={{ color: "#0a1d37" }}>👀 Appointment Overview</h2>
          <p style={{ color: "#333" }}>Color-coded appointments by staff and service</p>

          <div style={{ marginTop: "20px", display: "grid", gap: "15px" }}>
            {appointments.map((a) => (
              <div
                key={a.id}
                style={{
                  background: a.color,
                  borderRadius: "10px",
                  padding: "15px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
              >
                <strong>{a.service}</strong> with {a.staff} <br />
                {a.date} — {a.time}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
