import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddHotel() {
  const [location, setLocation] = useState("");
  const [HotelName,setHotelName] = useState("");
  const [Rating,setRating] = useState("");
  const [MaxCapacity, setMaxCapacity] = useState("");
  const [Rate, setRate] = useState("");
  const navigate = useNavigate();

  const Submit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:3001/AddHotel", {location,HotelName,Rating,MaxCapacity,Rate }) // Fixed field names
      .then((result) => {
        console.log(result);
        navigate("/homedash");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <h1 style={styles.heading}>Add Hotels</h1> {/* Fixed heading */}
        <form onSubmit={Submit}>
          <div style={styles.formGroup}>
            <h2 style={styles.subHeading}>Location</h2>
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="location" style={styles.label}>Location</label>
            <input
              type="text"
              id="location"
              name="location"
              placeholder="Enter location"
              required
              style={styles.input}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="Hotel Name" style={styles.label}>Hotel Name</label>
            <input
              type="text"
              id="Hotel Name"
              name="Hotel Name"
              placeholder="Enter The Hotel Name"
              required
              style={styles.input}
              onChange={(e) => setHotelName(e.target.value)}
            />
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="Rating" style={styles.label}>Rating</label>
            <input
              type="text"
              id="Rating"
              name="Rating"
              placeholder="Enter The Rating out of 10"
              required
              style={styles.input}
              onChange={(e) => setRating(e.target.value)}
            />
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="Max Capacity" style={styles.label}>Max Capacity</label>
            <input
              type="text"
              id="Max Capacity"
              name="Max Capacity"
              placeholder="Enter The Max Capacity"
              required
              style={styles.input}
              onChange={(e) => setMaxCapacity(e.target.value)}
            />
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="Rate" style={styles.label}>Rate</label>
            <input
              type="text"
              id="Rate"
              name="Rate"
              placeholder="Enter The Rate"
              required
              style={styles.input}
              onChange={(e) => setRate(e.target.value)}
            />
          </div>



          <button type="submit" style={styles.button}>Add Hotel</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  body: {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f9f9f9",
    margin: 0,
    padding: 0,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
  },
  container: {
    backgroundColor: "#ffffff",
    padding: "30px",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    width: "100%",
    maxWidth: "600px",
  },
  heading: {
    textAlign: "center",
    color: "#333",
  },
  subHeading: {
    textAlign: "center",
    color: "red",
    fontSize: "20px",
    marginBottom: "15px",
  },
  formGroup: {
    marginBottom: "20px",
  },
  label: {
    display: "block",
    fontSize: "16px",
    color: "#333",
    marginBottom: "5px",
    textAlign: "left",
  },
  input: {
    width: "100%",
    padding: "10px",
    fontSize: "14px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    marginTop: "5px",
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#0d0424",
    color: "white",
    border: "none",
    borderRadius: "4px",
    fontSize: "16px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
};

export default AddHotel; // Fixed export name
