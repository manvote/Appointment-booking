import React from "react";
import StaffSidebar from "../../components/StaffSidebar";
import Topbar from "../../components/Topbar";


function StaffDashboard() {
  

  return (
    <div style={{ display: "flex" }}>
      <StaffSidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          <h2 style={{ color: "#0a1d37" }}>👩‍🔧 Staff Dashboard</h2>
          <p style={{ color: "#1f3c88" }}>Welcome back! Here’s your daily overview:</p>

          {/* Dashboard Cards */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "20px",
              marginTop: "30px",
            }}
          >
            <div
              style={{
                backgroundColor: "white",
                borderRadius: "15px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                padding: "20px",
                flex: "1",
                textAlign: "center",
                minWidth: "200px",
              }}
            >
              <h3 style={{ color: "#1f3c88" }}>Today’s Appointments</h3>
              <h2 style={{ color: "#0a1d37" }}>8</h2>
            </div>

            <div
              style={{
                backgroundColor: "white",
                borderRadius: "15px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                padding: "20px",
                flex: "1",
                textAlign: "center",
                minWidth: "200px",
              }}
            >
              <h3 style={{ color: "#1f3c88" }}>Pending Tasks</h3>
              <h2 style={{ color: "#0a1d37" }}>3</h2>
            </div>

            <div
              style={{
                backgroundColor: "white",
                borderRadius: "15px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                padding: "20px",
                flex: "1",
                textAlign: "center",
                minWidth: "200px",
              }}
            >
              <h3 style={{ color: "#1f3c88" }}>Customer Ratings</h3>
              <h2 style={{ color: "#0a1d37" }}>⭐ 4.7 / 5</h2>
            </div>
          </div>

          
        </div>
      </div>
    </div>
  );
}



export default StaffDashboard;
