import React from "react";
import { useNavigate } from "react-router-dom";

function StaffSidebar() {
  const navigate = useNavigate();

  const menuItems = [
    { title: "Dashboard", path: "/staff/dashboard" },
    { title: "My Bookings", path: "/staff/bookings" },
    { title: "Availability", path: "/staff/availability" },
    { title: "Notifications", path: "/staff/notifications" },
    { title: "Settings", path: "/staff/settings" },
  ];

  return (
    <div
      style={{
        width: "209px",
        height: "100vh",
        backgroundColor: "#1f3c88",
        color: "white",
        padding: "20px",
        position: "fixed",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>👩‍🔧 Staff Panel</h2>

      {menuItems.map((item, index) => (
        <button
          key={index}
          onClick={() => navigate(item.path)}
          style={{
            display: "block",
            width: "100%",
            background: "none",
            color: "white",
            border: "none",
            textAlign: "left",
            padding: "12px 10px",
            cursor: "pointer",
            borderRadius: "8px",
            fontSize: "16px",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#b3d1f2")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "transparent")}
        >
          {item.title}
        </button>
      ))}
    </div>
  );
}

export default StaffSidebar;
