import React, { useState, useEffect } from "react";
import Sidebar from "../../../components/Sidebar";
import Topbar from "../../../components/Topbar";

export default function UserRoles() {
  const [roles, setRoles] = useState(() => {
    return JSON.parse(localStorage.getItem("roles")) || [
      { name: "Admin", permissions: ["All Access", "Edit", "View Reports"] },
      { name: "Staff", permissions: ["View Bookings", "Edit Availability"] },
      { name: "Customer", permissions: ["Book Appointment", "Give Feedback"] },
    ];
  });

  const [newRole, setNewRole] = useState("");
  const [newPerm, setNewPerm] = useState("");

  useEffect(() => {
    localStorage.setItem("roles", JSON.stringify(roles));
  }, [roles]);

  const addRole = () => {
    if (newRole.trim() === "") return alert("Enter a role name");
    setRoles([...roles, { name: newRole, permissions: [] }]);
    setNewRole("");
  };

  const deleteRole = (index) => {
    if (window.confirm("Delete this role?")) {
      const updated = [...roles];
      updated.splice(index, 1);
      setRoles(updated);
    }
  };

  const addPermission = (i) => {
    if (!newPerm.trim()) return alert("Enter a permission");
    const updated = [...roles];
    updated[i].permissions.push(newPerm);
    setRoles(updated);
    setNewPerm("");
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "230px", width: "100%", background: "#f9f9fb" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "30px" }}>
          <h2 style={{ color: "#1f3c88" }}>🔐 Manage User Roles</h2>

          <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
            <input
              placeholder="Enter new role"
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              style={{
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                width: "250px",
              }}
            />
            <button
              onClick={addRole}
              style={{
                background: "#1f3c88",
                color: "white",
                border: "none",
                borderRadius: "8px",
                padding: "10px 20px",
                cursor: "pointer",
              }}
            >
              ➕ Add Role
            </button>
          </div>

          {roles.map((role, i) => (
            <div
              key={i}
              style={{
                background: "white",
                marginTop: "20px",
                padding: "20px",
                borderRadius: "10px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            >
              <h3>{role.name}</h3>
              <ul>
                {role.permissions.map((p, j) => (
                  <li key={j}>{p}</li>
                ))}
              </ul>

              <input
                placeholder="Add permission"
                value={newPerm}
                onChange={(e) => setNewPerm(e.target.value)}
                style={{ padding: "6px", borderRadius: "5px", border: "1px solid #ccc" }}
              />
              <button
                onClick={() => addPermission(i)}
                style={{
                  marginLeft: "10px",
                  background: "#1f3c88",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  padding: "6px 12px",
                  cursor: "pointer",
                }}
              >
                Add
              </button>
              <button
                onClick={() => deleteRole(i)}
                style={{
                  marginLeft: "10px",
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  padding: "6px 12px",
                  cursor: "pointer",
                }}
              >
                🗑 Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
