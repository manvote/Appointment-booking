import React, { useState } from "react";
import CustomerSidebar from "../../components/CustomerSidebar";
import Topbar from "../../components/Topbar";

function Feedback() {
  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`⭐ Thank you! You rated us ${rating} stars and said: "${feedback}"`);
    setFeedback("");
    setRating(5);
  };

  return (
    <div style={{ display: "flex" }}>
      <CustomerSidebar />
      <div style={{ marginLeft: "230px", width: "100%" }}>
        <Topbar />
        <div style={{ marginTop: "90px", padding: "20px" }}>
          <h2 style={{ color: "#0a1d37" }}>💬 Feedback</h2>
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
            <label>Rate our service:</label>
            <select
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              style={input}
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r} Stars
                </option>
              ))}
            </select>

            <label>Write feedback:</label>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Type your comments..."
              rows="4"
              style={{ ...input, resize: "none" }}
              required
            ></textarea>

            <button type="submit" style={btn}>Submit Feedback</button>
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

export default Feedback;
