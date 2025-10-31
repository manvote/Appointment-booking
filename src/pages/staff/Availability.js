import React, { useState } from "react";
import StaffSidebar from "../../components/StaffSidebar";
import Topbar from "../../components/Topbar";

function Availability() {
  const [availability, setAvailability] = useState({
    monday: "9 AM - 6 PM",
    tuesday: "9 AM - 6 PM",
    wednesday: "9 AM - 6 PM",
  });

  const handleChange = (day, value) => {
    setAvailability({ ...availability, [day]: value });
  };

  return (
    
    <div style={{ display: "flex" }}>
      <StaffSidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          <h2 style={{ color: "#0a1d37" }}>🕓 Manage Availability</h2>
          {Object.keys(availability).map((day) => (
            <div key={day} style={{ marginTop: "15px" }}>
              <label style={{ marginRight: "10px", color: "#1f3c88" }}>
                {day.toUpperCase()}:
              </label>
              <input
                type="text"
                value={availability[day]}
                onChange={(e) => handleChange(day, e.target.value)}
                style={{
                  padding: "8px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Availability;
