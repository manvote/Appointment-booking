// src/pages/admin/CalendarView.js
import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";

function CalendarView() {
  const [view, setView] = useState("week");

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          <h2 style={{ color: "#0a1d37" }}>📅 Master Calendar View</h2>
          <div style={{ margin: "20px 0" }}>
            <button onClick={() => setView("day")} style={btn}>Day</button>
            <button onClick={() => setView("week")} style={btn}>Week</button>
            <button onClick={() => setView("month")} style={btn}>Month</button>
          </div>

          <div style={{ background: "white", borderRadius: "10px", padding: "30px", textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
            <h3>Current View: {view.toUpperCase()}</h3>
            <p style={{ color: "#555" }}>Here you can show dummy events or schedule blocks by staff/service.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const btn = {
  marginRight: "10px",
  padding: "10px 20px",
  borderRadius: "6px",
  border: "none",
  backgroundColor: "#1f3c88",
  color: "white",
  cursor: "pointer"
};

export default CalendarView;
