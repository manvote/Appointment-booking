import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleReset = (e) => {
    e.preventDefault();
    alert("Password reset link sent to " + email);
    navigate("/login");
  };

  return (
    <div style={{
      background: "linear-gradient(135deg, #b3d1f2, #0a1d37)",
      height: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}>
      <form onSubmit={handleReset}
        style={{
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "15px",
          width: "320px",
          boxShadow: "0 6px 15px rgba(0,0,0,0.1)"
        }}>
        <h2 style={{ textAlign: "center", color: "#0a1d37" }}>Forgot Password</h2>
        <input type="email" placeholder="Enter your email"
          value={email} onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", margin: "15px 0", padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }} />
        <button type="submit"
          style={{
            width: "100%",
            backgroundColor: "#1f3c88",
            color: "white",
            border: "none",
            padding: "10px",
            borderRadius: "8px",
            cursor: "pointer"
          }}>
          Send Reset Link
        </button>
        <p style={{ textAlign: "center", marginTop: "10px" }}>
          Back to{" "}
          <span style={{ color: "#1f3c88", cursor: "pointer" }} onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
      </form>
    </div>
  );
}

export default ForgotPassword;
