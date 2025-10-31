import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function ReportPeriodPage() {
  const [period, setPeriod] = useState("Weekly");

  const data = {
    Daily: [
      { name: "Mon", bookings: 20 },
      { name: "Tue", bookings: 18 },
      { name: "Wed", bookings: 25 },
      { name: "Thu", bookings: 15 },
      { name: "Fri", bookings: 28 },
      { name: "Sat", bookings: 32 },
      { name: "Sun", bookings: 22 },
    ],
    Weekly: [
      { name: "Week 1", bookings: 80 },
      { name: "Week 2", bookings: 95 },
      { name: "Week 3", bookings: 100 },
      { name: "Week 4", bookings: 87 },
    ],
    Monthly: [
      { name: "Jan", bookings: 320 },
      { name: "Feb", bookings: 400 },
      { name: "Mar", bookings: 350 },
      { name: "Apr", bookings: 420 },
      { name: "May", bookings: 390 },
    ],
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />

        <div style={{ marginTop: "90px", padding: "30px" }}>
          <h2 style={{ color: "#0a1d37" }}>📅 Report Periods</h2>
          <p style={{ color: "#555" }}>
            View bookings and performance across different time periods.
          </p>

          <div style={{ marginTop: "20px", marginBottom: "30px" }}>
            <label style={{ fontWeight: "bold", marginRight: "10px" }}>
              Select Period:
            </label>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              style={{
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            >
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
            </select>
          </div>

          <div
            style={{
              background: "white",
              borderRadius: "15px",
              padding: "20px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
              height: "400px",
            }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data[period]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="bookings" fill="#1f3c88" barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
