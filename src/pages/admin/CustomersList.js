import React, { useState, useEffect } from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";

function CustomersList() {
  

  const defaultCustomers = [
    { id: 1, name: "Aarav Mehta", email: "aarav@gmail.com", phone: "9876543210" },
    { id: 2, name: "Sneha Kapoor", email: "sneha@gmail.com", phone: "8765432109" },
    { id: 3, name: "Vikram Rao", email: "vikram@gmail.com", phone: "7654321098" },
  ];

  const [customers] = useState(() => {
    const stored = localStorage.getItem("customers");
    if (stored) return JSON.parse(stored);
    localStorage.setItem("customers", JSON.stringify(defaultCustomers));
    return defaultCustomers;
  });

  useEffect(() => {
    localStorage.setItem("customers", JSON.stringify(customers));
  }, [customers]);

  

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2 style={{ color: "#0a1d37" }}>👥 Customer Management</h2>
            
          </div>

          {customers.length === 0 ? (
            <p style={{ textAlign: "center", marginTop: "50px", color: "#0a1d37" }}>
              No customers found. Please add some 👥
            </p>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "20px",
                marginTop: "30px",
              }}
            >
              {customers.map((customer) => (
                <div
                  key={customer.id}
                  style={{
                    backgroundColor: "white",
                    borderRadius: "15px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    padding: "20px",
                    textAlign: "center",
                    transition: "transform 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  <img
                    src={`https://api.dicebear.com/7.x/initials/svg?seed=${customer.name}`}
                    alt={customer.name}
                    style={{ width: "80px", height: "80px", borderRadius: "50%", marginBottom: "10px" }}
                  />
                  <h3 style={{ color: "#0a1d37" }}>{customer.name}</h3>
                  <p style={{ fontSize: "0.9rem", color: "#333" }}>{customer.email}</p>
                  <p style={{ fontSize: "0.9rem", color: "#333" }}>{customer.phone}</p>

                  
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CustomersList;
