import React from "react";
import CustomerSidebar from "../../components/CustomerSidebar";
import Topbar from "../../components/Topbar";
import { useNavigate } from "react-router-dom";

function BookingConfirmation() {
  const navigate = useNavigate();
  const booking = JSON.parse(localStorage.getItem("latestBooking"));

  if (!booking) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h2>No booking found!</h2>
        <button
          onClick={() => navigate("/customer/book")}
          style={{
            background: "#1f3c88",
            color: "white",
            border: "none",
            borderRadius: "8px",
            padding: "10px 20px",
            cursor: "pointer",
          }}
        >
          Book Now
        </button>
      </div>
    );
  }

  const handleCancel = () => {
    localStorage.removeItem("latestBooking");
    navigate("/customer/mybookings");
  };

  return (
    <div style={{ display: "flex" }}>
      <CustomerSidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px", textAlign: "center" }}>
          <h2 style={{ color: "#0a1d37" }}>✅ Booking Confirmation</h2>

          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "10px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              maxWidth: "500px",
              margin: "30px auto",
            }}
          >
            <p><strong>Service:</strong> {booking.service}</p>
            <p><strong>Date:</strong> {booking.date}</p>
            <p><strong>Time:</strong> {booking.time}</p>
            <p><strong>Staff:</strong> {booking.staff}</p>

            <div style={{ marginTop: "20px" }}>
              <button
                onClick={() => navigate("/customer/payment")}
                style={{
                  background: "#1f3c88",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  padding: "10px 20px",
                  cursor: "pointer",
                  marginRight: "10px",
                }}
              >
                Proceed to Payment
              </button>
              <button
                onClick={handleCancel}
                style={{
                  background: "#ccc",
                  border: "none",
                  borderRadius: "8px",
                  padding: "10px 20px",
                  cursor: "pointer",
                }}
              >
                Cancel Booking
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingConfirmation;
