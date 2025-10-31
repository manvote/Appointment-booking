
import React from "react";
import CustomerSidebar from "../../components/CustomerSidebar";
import Topbar from "../../components/Topbar";


function CustomerDashboard() {
 

  return (
    <div style={{ display: "flex" }}>
      <CustomerSidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          <h2 style={{ color: "#0a1d37" }}>👤 Customer Dashboard</h2>
          <p style={{ color: "#1f3c88" }}>
            Welcome back! Manage your appointments and stay updated ✨
          </p>

          {/* Quick Actions */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "20px",
              marginTop: "30px",
            }}
          >
          
          </div>
        </div>
      </div>
    </div>
  );
}



export default CustomerDashboard;
