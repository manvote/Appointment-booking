import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";

function StaffCalendar() {
  const [selectedStaff, setSelectedStaff] = useState("Anita Sharma");

  const staffList = ["Anita Sharma", "Ravi Kumar", "Priya Patel"];

  const dummyAppointments = [
    { staff: "Anita Sharma", day: "Monday", time: "10:00 AM", service: "Haircut" },
    { staff: "Anita Sharma", day: "Wednesday", time: "2:00 PM", service: "Hair Spa" },
    { staff: "Ravi Kumar", day: "Tuesday", time: "11:30 AM", service: "Massage" },
    { staff: "Priya Patel", day: "Friday", time: "4:00 PM", service: "Facial" },
  ];

  const filteredAppointments = dummyAppointments.filter(
    (a) => a.staff === selectedStaff
  );

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flex: 1, marginLeft: "230px" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          <h2 style={{ color: "#0a1d37" }}>📅 Staff Calendar</h2>
          <p style={{ color: "#1f3c88" }}>View staff appointments by day</p>

          {/* Staff Selector */}
          <div style={{ marginTop: "20px" }}>
            <label style={{ marginRight: "10px", fontWeight: "bold" }}>
              Select Staff:
            </label>
            <select
              value={selectedStaff}
              onChange={(e) => setSelectedStaff(e.target.value)}
              style={{
                padding: "8px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            >
              {staffList.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Calendar Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: "15px",
              marginTop: "30px",
            }}
          >
            {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(
              (day) => (
                <div
                  key={day}
                  style={{
                    backgroundColor: "white",
                    borderRadius: "10px",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                    padding: "15px",
                  }}
                >
                  <h4 style={{ color: "#1f3c88", marginBottom: "10px" }}>{day}</h4>
                  {filteredAppointments
                    .filter((a) => a.day === day)
                    .map((a, index) => (
                      <div
                        key={index}
                        style={{
                          backgroundColor: "#b3d1f2",
                          borderRadius: "8px",
                          padding: "8px",
                          marginBottom: "8px",
                          color: "#0a1d37",
                        }}
                      >
                        {a.time} — {a.service}
                      </div>
                    ))}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StaffCalendar;
