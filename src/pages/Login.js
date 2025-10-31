import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(""); // ✅ role chosen by user

  const handleLogin = (e) => {
    e.preventDefault();

    // ✅ redirect after login based on selected role
    if (role === "Admin" && email === "admin@gmail.com" && password === "admin123") {
      navigate("/admin/dashboard");
    } else if (role === "Staff" && email === "staff@gmail.com" && password === "staff123") {
      navigate("/staff/dashboard");
    } else if (role === "Customer" && email === "customer@gmail.com" && password === "cust123") {
      navigate("/customer/dashboard");
    } else {
      alert("Invalid credentials or role mismatch!");
    }
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #b3d1f2, #0a1d37)",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "15px",
          width: "320px",
          boxShadow: "0 6px 15px rgba(0,0,0,0.1)"
        }}
      >
        <h2 style={{ textAlign: "center", color: "#0a1d37" }}>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            margin: "15px 0",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            margin: "10px 0",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        />

        {/* ✅ role selection dropdown */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{
            width: "100%",
            margin: "10px 0",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        >
          <option value="">Select Role</option>
          <option value="Admin">Admin</option>
          <option value="Staff">Staff</option>
          <option value="Customer">Customer</option>
        </select>

        <button
          type="submit"
          style={{
            width: "100%",
            backgroundColor: "#1f3c88",
            color: "white",
            border: "none",
            padding: "10px",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Login
        </button>

        <p style={{ textAlign: "center", marginTop: "10px" }}>
          <span
            style={{ color: "#1f3c88", cursor: "pointer" }}
            onClick={() => navigate("/signup")}
          >
            Create an Account
          </span>{" "}
          |{" "}
          <span
            style={{ color: "#1f3c88", cursor: "pointer" }}
            onClick={() => navigate("/forgot-password")}
          >
            Forgot Password?
          </span>
        </p>
      </form>
    </div>
  );
}

export default Login;
