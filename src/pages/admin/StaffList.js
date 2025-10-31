import React, { useState, useEffect } from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import { useNavigate } from "react-router-dom";

function StaffList() {
  const navigate = useNavigate();

  const defaultStaff = [
    { id: 1, name: "Anita Sharma", role: "Hair Stylist", email: "anita@salon.com", phone: "9876543210" },
    { id: 2, name: "Ravi Kumar", role: "Massage Therapist", email: "ravi@salon.com", phone: "8765432109" },
    { id: 3, name: "Priya Patel", role: "Beautician", email: "priya@salon.com", phone: "7654321098" },
  ];

  // ✅ Load staff from localStorage only once
  const [staffMembers, setStaffMembers] = useState(() => {
    const stored = localStorage.getItem("staffMembers");
    if (stored) {
      return JSON.parse(stored);
    } else {
      localStorage.setItem("staffMembers", JSON.stringify(defaultStaff));
      return defaultStaff;
    }
  });

  // ✅ Save to localStorage whenever list changes
  useEffect(() => {
    localStorage.setItem("staffMembers", JSON.stringify(staffMembers));
  }, [staffMembers]);

  // ✅ Delete a staff
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to remove this staff member?")) {
      const updated = staffMembers.filter((s) => s.id !== id);
      setStaffMembers(updated);
      localStorage.setItem("staffMembers", JSON.stringify(updated));
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2 style={{ color: "#0a1d37" }}>👩‍💼 Staff Management</h2>
            <button
              onClick={() => navigate("/admin/staff/add")}
              style={{
                backgroundColor: "#1f3c88",
                color: "white",
                border: "none",
                borderRadius: "8px",
                padding: "10px 20px",
                cursor: "pointer",
              }}
            >
              ➕ Add Staff
            </button>
          </div>

          {/* Staff Cards */}
          {staffMembers.length === 0 ? (
            <p style={{ textAlign: "center", marginTop: "50px", color: "#0a1d37" }}>
              No staff members found. Please add new staff 👩‍💼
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
              {staffMembers.map((staff) => (
                <div
                  key={staff.id}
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
                    src={`https://api.dicebear.com/7.x/initials/svg?seed=${staff.name}`}
                    alt={staff.name}
                    style={{ width: "80px", height: "80px", borderRadius: "50%", marginBottom: "10px" }}
                  />
                  <h3 style={{ color: "#0a1d37" }}>{staff.name}</h3>
                  <p style={{ color: "#1f3c88", margin: "5px 0" }}>{staff.role}</p>
                  <p style={{ fontSize: "0.9rem", color: "#333" }}>{staff.email}</p>
                  <p style={{ fontSize: "0.9rem", color: "#333" }}>{staff.phone}</p>

                  <div style={{ marginTop: "10px", display: "flex", justifyContent: "center", gap: "10px" }}>
                    <button
                      style={{
                        backgroundColor: "#b3d1f2",
                        border: "none",
                        borderRadius: "8px",
                        padding: "8px 15px",
                        cursor: "pointer",
                        color: "#0a1d37",
                      }}
                      onClick={() => navigate(`/admin/staff/add?id=${staff.id}`)}
                    >
                      View / Edit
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
                      onClick={() => handleDelete(staff.id)}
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

export default StaffList;
