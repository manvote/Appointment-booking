import React, { useState } from "react";
import CustomerSidebar from "../../components/CustomerSidebar";
import Topbar from "../../components/Topbar";
import { useNavigate } from "react-router-dom";

function BookAppointment() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    service: "",
    date: "",
    time: "",
    staff: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Create booking object
    const booking = {
      id: Date.now(),
      ...formData,
      status: "Pending Payment",
    };

    // Save to localStorage
    localStorage.setItem("latestBooking", JSON.stringify(booking));

    // Also push to global bookings list
    const existing = JSON.parse(localStorage.getItem("bookings")) || [];
    existing.push(booking);
    localStorage.setItem("bookings", JSON.stringify(existing));

    // Redirect to confirmation page
    navigate("/customer/booking-confirmation");
  };

  return (
    <div style={{ display: "flex" }}>
      <CustomerSidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          <h2 style={{ color: "#0a1d37" }}>📅 Book Appointment</h2>
          <form
            onSubmit={handleSubmit}
            style={{
              backgroundColor: "white",
              borderRadius: "10px",
              padding: "25px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              maxWidth: "500px",
              marginTop: "20px",
            }}
          >
            <label>Service:</label>
            <input
              type="text"
              name="service"
              value={formData.service}
              onChange={handleChange}
              placeholder="e.g., Facial, Haircut"
              style={input}
              required
            />

            <label>Date:</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              style={input}
              required
            />

            <label>Time:</label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              style={input}
              required
            />

            <label>Preferred Staff:</label>
            <input
              type="text"
              name="staff"
              value={formData.staff}
              onChange={handleChange}
              placeholder="Enter staff name"
              style={input}
            />

            <button type="submit" style={btn}>
              Confirm Booking
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

const input = {
  width: "100%",
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  margin: "10px 0 20px 0",
};
const btn = {
  backgroundColor: "#1f3c88",
  color: "white",
  border: "none",
  borderRadius: "8px",
  padding: "10px 20px",
  cursor: "pointer",
};

export default BookAppointment;
