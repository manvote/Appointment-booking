import React from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import {
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";


export default function ReportsDashboard() {
  const data = [
    { name: "Week 1", bookings: 80, revenue: 12000, performance: 85 },
    { name: "Week 2", bookings: 95, revenue: 14500, performance: 90 },
    { name: "Week 3", bookings: 100, revenue: 16000, performance: 92 },
    { name: "Week 4", bookings: 87, revenue: 13000, performance: 88 },
  ];

  const stats = [
    { title: "Total Bookings", value: "362", color: "#1f3c88" },
    { title: "Total Revenue", value: "₹55,500", color: "#2e8b57" },
    { title: "Top Staff", value: "Priya Sharma", color: "#ffb703" },
  ];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "230px", width: "100%", background: "#f9f9fb" }}>
        <Topbar />

        <div style={{ marginTop: "90px", padding: "30px" }}>
          <h2 style={{ color: "#0a1d37" }}>📊 Dashboard Reports</h2>
          <p style={{ color: "#555", marginBottom: "30px" }}>
            View summary analytics for bookings, revenue, and performance.
          </p>

          {/* --- Summary Cards --- */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "20px",
              marginBottom: "40px",
            }}
          >
            {stats.map((item, index) => (
              <div
                key={index}
                style={{
                  background: item.color,
                  color: "white",
                  borderRadius: "15px",
                  padding: "25px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                  textAlign: "center",
                  transition: "0.3s",
                }}
              >
                <h3 style={{ fontSize: "1.1rem", opacity: "0.9" }}>
                  {item.title}
                </h3>
                <h2 style={{ fontSize: "1.8rem", marginTop: "10px" }}>
                  {item.value}
                </h2>
              </div>
            ))}
          </div>

          {/* --- Combined Chart --- */}
          <div
            style={{
              background: "white",
              borderRadius: "15px",
              padding: "30px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
            }}
          >
            <h3 style={{ color: "#0a1d37", marginBottom: "20px" }}>
              📈 Weekly Revenue & Bookings Trend
            </h3>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis yAxisId="left" orientation="left" />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="#ff7300"
                  tickFormatter={(val) => `${val}%`}
                />
                <Tooltip />
                <Legend />
                <Bar
                  yAxisId="left"
                  dataKey="revenue"
                  fill="#1f3c88"
                  barSize={40}
                  name="Revenue (₹)"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="performance"
                  stroke="#ff7300"
                  strokeWidth={3}
                  name="Staff Performance (%)"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
