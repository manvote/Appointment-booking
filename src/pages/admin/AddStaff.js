import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";

function AddStaff() {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    email: "",
    phone: "",
    availability: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Staff details saved successfully!");
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          <h2 style={{ color: "#0a1d37", marginBottom: "20px" }}>➕ Add / Edit Staff</h2>

          <form
            onSubmit={handleSubmit}
            style={{
              backgroundColor: "white",
              borderRadius: "15px",
              padding: "30px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              width: "500px",
              maxWidth: "100%",
            }}
          >
            <label>Name:</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter staff name"
              style={inputStyle}
              required
            />

            <label>Role:</label>
            <input
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="e.g., Hair Stylist"
              style={inputStyle}
              required
            />

            <label>Email:</label>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter staff email"
              style={inputStyle}
              required
            />

            <label>Phone:</label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              style={inputStyle}
              required
            />

            <label>Availability:</label>
            <select
              name="availability"
              value={formData.availability}
              onChange={handleChange}
              style={inputStyle}
              required
            >
              <option value="">Select</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="On Leave">On Leave</option>
            </select>

            <button
              type="submit"
              style={{
                backgroundColor: "#1f3c88",
                color: "white",
                border: "none",
                borderRadius: "8px",
                padding: "10px 20px",
                cursor: "pointer",
                marginTop: "15px",
              }}
            >
              Save Staff
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  marginBottom: "15px",
};

export default AddStaff;
