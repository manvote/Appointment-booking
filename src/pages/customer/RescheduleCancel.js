import React, { useState, useEffect } from "react";
import CustomerSidebar from "../../components/CustomerSidebar";
import Topbar from "../../components/Topbar";
import { useNavigate } from "react-router-dom";

function RescheduleCancel() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");

  useEffect(() => {
    const savedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(savedBookings);
    if (savedBookings.length > 0) {
      setSelectedBooking(savedBookings[0]);
    }
  }, []);

  const handleSave = () => {
    if (!selectedBooking) return;
    const updatedBookings = bookings.map((booking) =>
      booking.service === selectedBooking.service
        ? { ...booking, date: newDate || booking.date, time: newTime || booking.time }
        : booking
    );
    localStorage.setItem("bookings", JSON.stringify(updatedBookings));

    alert("✅ Booking updated successfully!");
    navigate("/customer/mybookings"); // ✅ Redirects to My Bookings
  };

  const handleCancel = () => {
    if (!selectedBooking) return;
    const updatedBookings = bookings.filter(
      (booking) => booking.service !== selectedBooking.service
    );
    localStorage.setItem("bookings", JSON.stringify(updatedBookings));

    alert("❌ Booking cancelled successfully!");
    navigate("/customer/mybookings"); // ✅ Redirects to My Bookings
  };

  return (
    <div style={{ display: "flex" }}>
      <CustomerSidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          <h2 style={{ color: "#0a1d37" }}>🔁 Reschedule or Cancel Booking</h2>

          {selectedBooking ? (
            <div
              style={{
                backgroundColor: "white",
                padding: "25px",
                borderRadius: "10px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                marginTop: "20px",
                maxWidth: "500px",
              }}
            >
              <p>
                <b>Editing:</b> {selectedBooking.service}
              </p>
              <label>New Date:</label>
              <input
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                style={input}
              />
              <label>New Time:</label>
              <input
                type="time"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                style={input}
              />
              <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
                <button style={saveBtn} onClick={handleSave}>
                  Save Changes
                </button>
                <button style={cancelBtn} onClick={handleCancel}>
                  Cancel Booking
                </button>
              </div>
            </div>
          ) : (
            <p>No booking selected.</p>
          )}
        </div>
      </div>
    </div>
  );
}

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const saveBtn = {
  backgroundColor: "#1f3c88",
  color: "white",
  border: "none",
  borderRadius: "8px",
  padding: "10px 20px",
  cursor: "pointer",
};

const cancelBtn = {
  backgroundColor: "#dc3545",
  color: "white",
  border: "none",
  borderRadius: "8px",
  padding: "10px 20px",
  cursor: "pointer",
};

export default RescheduleCancel;
