import React, { useState, useEffect } from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import { useNavigate, useLocation } from "react-router-dom";

function AddService() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const serviceId = queryParams.get("id");

  const [formData, setFormData] = useState({
    name: "",
    category: "Hair",
    duration: "",
    price: "",
    description: "",
  });

  useEffect(() => {
    if (serviceId) {
      const stored = JSON.parse(localStorage.getItem("services")) || [];
      const existing = stored.find((s) => s.id === Number(serviceId));
      if (existing) setFormData(existing);
    }
  }, [serviceId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const stored = JSON.parse(localStorage.getItem("services")) || [];

    if (serviceId) {
      const updated = stored.map((s) =>
        s.id === Number(serviceId) ? { ...s, ...formData } : s
      );
      localStorage.setItem("services", JSON.stringify(updated));
      alert("✅ Service updated!");
    } else {
      const newService = { ...formData, id: Date.now() };
      stored.push(newService);
      localStorage.setItem("services", JSON.stringify(stored));
      alert("✅ New service added!");
    }

    navigate("/admin/services");
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          <h2 style={{ color: "#0a1d37", marginBottom: "20px" }}>
            {serviceId ? "✏️ Edit Service" : "➕ Add New Service"}
          </h2>

          <form
            onSubmit={handleSubmit}
            style={{
              backgroundColor: "white",
              padding: "30px",
              borderRadius: "15px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              maxWidth: "600px",
              margin: "auto",
            }}
          >
            {/* Service Name */}
            <div style={{ marginBottom: "15px" }}>
              <label style={{ color: "#0a1d37" }}>Service Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "8px",
                  border: "1px solid #b3d1f2",
                  marginTop: "5px",
                }}
              />
            </div>

            {/* Category Dropdown */}
            <div style={{ marginBottom: "15px" }}>
              <label style={{ color: "#0a1d37" }}>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "8px",
                  border: "1px solid #b3d1f2",
                  marginTop: "5px",
                }}
              >
                <option value="Hair">Hair</option>
                <option value="Skin">Skin</option>
                <option value="Body">Body</option>
                <option value="Nails">Nails</option>
                <option value="Makeup">Makeup</option>
                <option value="Spa">Spa</option>
              </select>
            </div>

            {/* Duration */}
            <div style={{ marginBottom: "15px" }}>
              <label style={{ color: "#0a1d37" }}>Duration</label>
              <input
                type="text"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                required
                placeholder="e.g. 45 mins"
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "8px",
                  border: "1px solid #b3d1f2",
                  marginTop: "5px",
                }}
              />
            </div>

            {/* Price */}
            <div style={{ marginBottom: "15px" }}>
              <label style={{ color: "#0a1d37" }}>Price</label>
              <input
                type="text"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                placeholder="e.g. ₹500"
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "8px",
                  border: "1px solid #b3d1f2",
                  marginTop: "5px",
                }}
              />
            </div>

            {/* Description */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ color: "#0a1d37" }}>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                required
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "8px",
                  border: "1px solid #b3d1f2",
                  marginTop: "5px",
                  resize: "none",
                }}
              />
            </div>

            {/* Buttons */}
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <button
                type="button"
                onClick={() => navigate("/admin/services")}
                style={{
                  backgroundColor: "#b3d1f2",
                  color: "#0a1d37",
                  border: "none",
                  borderRadius: "8px",
                  padding: "10px 20px",
                  cursor: "pointer",
                }}
              >
                ← Back
              </button>

              <button
                type="submit"
                style={{
                  backgroundColor: "#1f3c88",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  padding: "10px 20px",
                  cursor: "pointer",
                }}
              >
                {serviceId ? "Save Changes" : "Add Service"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddService;
