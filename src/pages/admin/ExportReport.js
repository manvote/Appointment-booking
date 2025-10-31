import React from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";

export default function ExportReport() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />

        <div style={{ marginTop: "90px", padding: "30px" }}>
          <h2 style={{ color: "#0a1d37" }}>📄 Export Reports</h2>
          <p style={{ color: "#555" }}>
            Export analytics and booking data for your business records.
          </p>

          <div
            style={{
              backgroundColor: "white",
              borderRadius: "15px",
              padding: "30px",
              marginTop: "20px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
              textAlign: "center",
            }}
          >
            <h3 style={{ color: "#0a1d37", marginBottom: "15px" }}>
              Download Options
            </h3>

            <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
              <button
                style={{
                  background: "#1f3c88",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  padding: "12px 25px",
                  cursor: "pointer",
                  fontSize: "1rem",
                }}
                onClick={() => alert("📄 Downloading PDF Report (Dummy Action)")}
              >
                📑 Download PDF
              </button>

              <button
                style={{
                  background: "#b3d1f2",
                  color: "#0a1d37",
                  border: "none",
                  borderRadius: "8px",
                  padding: "12px 25px",
                  cursor: "pointer",
                  fontSize: "1rem",
                }}
                onClick={() => alert("📊 Downloading Excel Report (Dummy Action)")}
              >
                📊 Download Excel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
