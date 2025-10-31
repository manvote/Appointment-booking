import React, { useState } from "react";
import StaffSidebar from "../../components/StaffSidebar";
import Topbar from "../../components/Topbar";
import { useNavigate } from "react-router-dom";

function StaffSettings() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("selectedRole");
    navigate("/login");
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const themeStyles = {
    backgroundColor: darkMode ? "#0a1d37" : "#f4f6fa",
    color: darkMode ? "white" : "#0a1d37",
    minHeight: "100vh",
  };

  return (
    <div style={{ display: "flex" }}>
      <StaffSidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ ...themeStyles, padding: "20px", marginTop: "80px" }}>
          <h2>⚙️ Staff Settings</h2>

          {/* Profile Card */}
          <div
            style={{
              backgroundColor: darkMode ? "#142850" : "white",
              borderRadius: "15px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              padding: "25px",
              marginTop: "20px",
              maxWidth: "500px",
            }}
          >
            <h3>👩‍🔧 Staff Profile</h3>
            <p><strong>Name:</strong> Ravi Kumar</p>
            <p><strong>Email:</strong> staff@salon.com</p>
            <p><strong>Role:</strong> Senior Hair Stylist</p>
          </div>

          {/* Theme Toggle */}
          <div
            style={{
              backgroundColor: darkMode ? "#142850" : "white",
              borderRadius: "15px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              padding: "25px",
              marginTop: "30px",
              maxWidth: "500px",
            }}
          >
            <h3>🎨 Theme Settings</h3>
            <label style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <input
                type="checkbox"
                checked={darkMode}
                onChange={toggleTheme}
                style={{ transform: "scale(1.3)" }}
              />
              {darkMode ? "Dark Mode Enabled 🌙" : "Light Mode Enabled ☀️"}
            </label>
          </div>

          {/* Logout */}
          <div
            style={{
              marginTop: "40px",
              maxWidth: "500px",
              textAlign: "center",
            }}
          >
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: "#d9534f",
                color: "white",
                border: "none",
                borderRadius: "8px",
                padding: "10px 20px",
                cursor: "pointer",
              }}
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StaffSettings;
