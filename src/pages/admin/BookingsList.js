import React from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";

function BookingsList() {
  const bookings = [
    { id: 1, customer: "Priya Sharma", service: "Haircut", staff: "Anita", date: "2025-10-29", time: "10:00 AM", status: "Confirmed" },
    { id: 2, customer: "Ravi Kumar", service: "Facial", staff: "Reena", date: "2025-10-29", time: "11:30 AM", status: "Pending" },
    { id: 3, customer: "Sita Verma", service: "Spa", staff: "Anita", date: "2025-10-30", time: "2:00 PM", status: "Completed" },
  ];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          <h2 style={{ color: "#0a1d37", marginBottom: "20px" }}>📅 All Bookings</h2>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              backgroundColor: "white",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              borderRadius: "10px",
            }}
          >
            <thead style={{ backgroundColor: "#b3d1f2", color: "#0a1d37" }}>
              <tr>
                <th style={{ padding: "12px" }}>Customer</th>
                <th style={{ padding: "12px" }}>Service</th>
                <th style={{ padding: "12px" }}>Staff</th>
                <th style={{ padding: "12px" }}>Date</th>
                <th style={{ padding: "12px" }}>Time</th>
                <th style={{ padding: "12px" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr
                  key={b.id}
                  style={{
                    textAlign: "center",
                    borderBottom: "1px solid #ddd",
                    backgroundColor: "#fff",
                  }}
                >
                  <td style={{ padding: "12px" }}>{b.customer}</td>
                  <td style={{ padding: "12px" }}>{b.service}</td>
                  <td style={{ padding: "12px" }}>{b.staff}</td>
                  <td style={{ padding: "12px" }}>{b.date}</td>
                  <td style={{ padding: "12px" }}>{b.time}</td>
                  <td style={{ padding: "12px", color: "#1f3c88" }}>{b.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default BookingsList;
