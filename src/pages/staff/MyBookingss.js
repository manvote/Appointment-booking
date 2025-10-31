import React from "react";
import StaffSidebar from "../../components/StaffSidebar";
import Topbar from "../../components/Topbar";


function MyBookings() {
  const bookings = [
    { id: 1, customer: "Anita Sharma", service: "Facial", time: "10:00 AM" },
    { id: 2, customer: "Ravi Kumar", service: "Haircut", time: "12:30 PM" },
    { id: 3, customer: "Priya Patel", service: "Manicure", time: "3:00 PM" },
  ];

  return (
    <div style={{ display: "flex" }}>
      <StaffSidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          <h2 style={{ color: "#0a1d37" }}>📅 My Bookings</h2>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginTop: "20px",
              backgroundColor: "white",
              borderRadius: "10px",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#b3d1f2", color: "#0a1d37" }}>
                <th style={thStyle}>Customer</th>
                <th style={thStyle}>Service</th>
                <th style={thStyle}>Time</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td style={tdStyle}>{b.customer}</td>
                  <td style={tdStyle}>{b.service}</td>
                  <td style={tdStyle}>{b.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const thStyle = { padding: "12px", textAlign: "left" };
const tdStyle = { padding: "12px", borderBottom: "1px solid #ddd" };

export default MyBookings;
