import React, { useState } from "react";
import CustomerSidebar from "../../components/CustomerSidebar";
import Topbar from "../../components/Topbar";
import { useNavigate } from "react-router-dom";

function CustomerSettings() {
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("selectedRole");
    navigate("/login");
  };

  const toggleTheme = () => setDarkMode(!darkMode);

  const theme = {
    backgroundColor: darkMode ? "#0a1d37" : "#f4f6fa",
    color: darkMode ? "white" : "#0a1d37",
    minHeight: "100vh",
  };

  return (
    <div style={{ display: "flex" }}>
      <CustomerSidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ ...theme, padding: "20px", marginTop: "80px" }}>
          <h2>⚙️ Customer Settings</h2>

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
            <h3>👤 Profile</h3>
            <p><strong>Name:</strong> Anita Sharma</p>
            <p><strong>Email:</strong> customer@salon.com</p>
            <p><strong>Membership:</strong> Gold</p>
          </div>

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

          <div style={{ marginTop: "40px", textAlign: "center" }}>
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

export default CustomerSettings;
