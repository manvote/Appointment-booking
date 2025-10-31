import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";

function StaffAvailability() {
  const [availability, setAvailability] = useState([
    { id: 1, name: "Anita Sharma", status: "Available" },
    { id: 2, name: "Ravi Kumar", status: "Available" },
    { id: 3, name: "Priya Patel", status: "On Leave" },
  ]);

  const toggleStatus = (id) => {
    const updated = availability.map((staff) =>
      staff.id === id
        ? {
            ...staff,
            status: staff.status === "Available" ? "On Leave" : "Available",
          }
        : staff
    );
    setAvailability(updated);
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flex: 1, marginLeft: "230px" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          <h2 style={{ color: "#0a1d37" }}>🕓 Staff Availability</h2>
          <p style={{ color: "#1f3c88" }}>Manage staff working days and leaves</p>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginTop: "30px",
              backgroundColor: "white",
              borderRadius: "10px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#1f3c88", color: "white" }}>
                <th style={th}>Name</th>
                <th style={th}>Current Status</th>
                <th style={th}>Action</th>
              </tr>
            </thead>
            <tbody>
              {availability.map((staff) => (
                <tr key={staff.id}>
                  <td style={td}>{staff.name}</td>
                  <td style={td}>
                    <span
                      style={{
                        color: staff.status === "Available" ? "green" : "red",
                        fontWeight: "bold",
                      }}
                    >
                      {staff.status}
                    </span>
                  </td>
                  <td style={td}>
                    <button
                      onClick={() => toggleStatus(staff.id)}
                      style={{
                        backgroundColor:
                          staff.status === "Available" ? "#d9534f" : "#1f3c88",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        padding: "8px 15px",
                        cursor: "pointer",
                      }}
                    >
                      {staff.status === "Available" ? "Mark Leave" : "Mark Available"}
                    </button>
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

const th = {
  padding: "12px",
  textAlign: "left",
};

const td = {
  padding: "10px 12px",
  borderBottom: "1px solid #ddd",
};

export default StaffAvailability;
