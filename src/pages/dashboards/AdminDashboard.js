import React from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import Card from "../../components/Card";

function AdminDashboard() {
  const data = [
    { title: "Total Bookings", value: "124" },
    { title: "Total Revenue", value: "₹52,000" },
    { title: "Total Staff", value: "8" },
  ];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div
          style={{
            marginTop: "90px",
            padding: "20px",
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {data.map((item, index) => (
            <Card key={index} title={item.title} value={item.value} />
          ))}
        </div>

        <div
          style={{
            margin: "20px",
            backgroundColor: "#eaf3ff",
            padding: "40px",
            borderRadius: "15px",
            textAlign: "center",
            color: "#0a1d37",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          📊 Charts and Analytics Section (coming soon)
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
