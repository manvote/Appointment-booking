import React from "react";
import { useNavigate } from "react-router-dom";

function CustomerSidebar() {
  const navigate = useNavigate();
  const menuItems = [
    { title: "Dashboard", path: "/customer/dashboard" },
    { title: "Book Appointment", path: "/customer/book" },
    { title: "My Bookings", path: "/customer/mybookings" },
    { title: "Feedback", path: "/customer/feedback" },
    { title: "Notifications", path: "/customer/notifications" },
    { title: "Settings", path: "/customer/settings" },
  ];

  return (
    <div
      style={{
        width: "210px",
        height: "100vh",
        backgroundColor: "#5a72b0ff",
        color: "white",
        padding: "20px",
        position: "fixed",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>👤 Customer Panel</h2>
      {menuItems.map((item) => (
        <button
          key={item.title}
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

export default CustomerSidebar;
