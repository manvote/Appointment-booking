import React, { useState, useEffect } from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import { useNavigate } from "react-router-dom";

function ServicesList() {
  const navigate = useNavigate();

  const defaultServices = [
    { id: 1, name: "Hair Cut", category: "Hair", duration: "30 mins", price: "₹300", description: "Basic haircut with styling." },
    { id: 2, name: "Facial", category: "Skin", duration: "45 mins", price: "₹700", description: "Glowing facial with natural products." },
    { id: 3, name: "Body Massage", category: "Body", duration: "60 mins", price: "₹1200", description: "Relaxing full body massage." },
  ];

  const [services, setServices] = useState(() => {
    const stored = localStorage.getItem("services");
    if (stored) return JSON.parse(stored);
    localStorage.setItem("services", JSON.stringify(defaultServices));
    return defaultServices;
  });

  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    localStorage.setItem("services", JSON.stringify(services));
  }, [services]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      const updated = services.filter((s) => s.id !== id);
      setServices(updated);
      localStorage.setItem("services", JSON.stringify(updated));
    }
  };

  const filteredServices =
    selectedCategory === "All"
      ? services
      : services.filter((s) => s.category === selectedCategory);

  const uniqueCategories = ["All", ...new Set(services.map((s) => s.category))];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <h2 style={{ color: "#0a1d37" }}>💇‍♀️ Services Management</h2>
            <button
              onClick={() => navigate("/admin/services/add")}
              style={{
                backgroundColor: "#1f3c88",
                color: "white",
                border: "none",
                borderRadius: "8px",
                padding: "10px 20px",
                cursor: "pointer",
              }}
            >
              ➕ Add Service
            </button>
          </div>

          {/* Category Filter */}
          <div style={{ marginBottom: "20px", textAlign: "right" }}>
            <label style={{ marginRight: "10px", color: "#0a1d37" }}>Filter by Category:</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{
                padding: "8px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            >
              {uniqueCategories.map((category, index) => (
                <option key={index} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Services List */}
          {filteredServices.length === 0 ? (
            <p style={{ textAlign: "center", marginTop: "50px", color: "#0a1d37" }}>
              No services found for this category 💇‍♀️
            </p>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "20px",
              }}
            >
              {filteredServices.map((service) => (
                <div
                  key={service.id}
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
                  <h3 style={{ color: "#0a1d37" }}>{service.name}</h3>
                  <p style={{ color: "#1f3c88" }}>{service.category}</p>
                  <p style={{ color: "#1f3c88" }}>{service.duration}</p>
                  <p style={{ fontWeight: "bold", color: "#0a1d37" }}>{service.price}</p>
                  <p style={{ fontSize: "0.9rem", color: "#333", marginBottom: "10px" }}>
                    {service.description}
                  </p>

                  <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
                    <button
                      style={{
                        backgroundColor: "#b3d1f2",
                        border: "none",
                        borderRadius: "8px",
                        padding: "8px 15px",
                        cursor: "pointer",
                        color: "#0a1d37",
                      }}
                      onClick={() => navigate(`/admin/services/add?id=${service.id}`)}
                    >
                      Edit
                    </button>

                    <button
                      style={{
                        backgroundColor: "#f5a6a6",
                        border: "none",
                        borderRadius: "8px",
                        padding: "8px 15px",
                        cursor: "pointer",
                        color: "#0a1d37",
                      }}
                      onClick={() => handleDelete(service.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ServicesList;
