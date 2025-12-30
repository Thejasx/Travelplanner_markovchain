import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";  // Importing axios
import "./UserFeedback.css";

const UserFeedback = () => {
  const [feedback, setFeedback] = useState(""); // Initialize feedback as an empty string
  const [rating, setRating] = useState("");  // Initialize rating as an empty string
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check if feedback and rating are not empty
    if (!feedback || !rating) {
      alert("Please provide both a rating and feedback.");
      return;
    }

    // Sending data to the backend
    axios
      .post("http://localhost:3001/AddFeedback", { rating, feedback })
      .then((result) => {
        console.log(result);
        navigate("/userdash");
      })
      .catch((err) => {
        console.error("Error submitting feedback:", err);
        alert("There was an error submitting your feedback.");
      });
  };

  return (
    <div className="feedback-container">
      <h2>User Feedback</h2>
      <form onSubmit={handleSubmit} className="feedback-form" method="post">
        <label htmlFor="rating">Rate your experience:</label>
        <select
          id="rating"
          value={rating} // Controlled component
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="5">⭐️⭐️⭐️⭐️⭐️ - Excellent</option>
          <option value="4">⭐️⭐️⭐️⭐️ - Good</option>
          <option value="3">⭐️⭐️⭐️ - Average</option>
          <option value="2">⭐️⭐️ - Below Average</option>
          <option value="1">⭐️ - Poor</option>
        </select>

        <label htmlFor="feedback">Your Feedback:</label>
        <textarea
          id="feedback"
          placeholder="Share your experience..."
          value={feedback} // Controlled component
          onChange={(e) => setFeedback(e.target.value)}
          required
        ></textarea>
        <button type="submit" className="submit-btn">Submit</button>
      </form>
    </div>
  );
};

export default UserFeedback;
