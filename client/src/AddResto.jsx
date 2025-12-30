import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddResto() {
  const [location, setLocation] = useState("");
  const [RestaurantName,SetRestaurantName] = useState("");
  const [menu, setMenu] = useState("");
  const [minbudget, setminbudget] = useState("");
    const [maxbudget, setmaxbudget] = useState("");
  const navigate = useNavigate();

  const Submit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:3001/AddResto", { RestaurantName,location, menu ,minbudget,maxbudget }) // Fixed field names
      .then((result) => {
        console.log(result);
        navigate("/homedash");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <h1 style={styles.heading}>Add a New Restaurant</h1> {/* Fixed heading */}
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
            <label htmlFor="Restaurant Name" style={styles.label}>Restaurant Name</label>
            <input
              type="text"
              id="Restaurant Name"
              name="Restaurant Name"
              placeholder="Enter The Restaurant Name"
              required
              style={styles.input}
              onChange={(e) => SetRestaurantName(e.target.value)}
            />
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="menu" style={styles.label}>Menu</label>
            <textarea
              id="menu"
              name="menu"
              placeholder="Enter the Menu"
              required
              style={{ ...styles.input, height: "100px", resize: "none" }}
              onChange={(e) => setMenu(e.target.value)} // Fixed state update
            />
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="minbudget" style={styles.label}>minbudget</label>
            <input
              type="text"
              id="minbudget"
              name="minbudget"
              placeholder="Enter the minbudget"
              required
              style={styles.input}
              onChange={(e) => setminbudget(e.target.value)}
            />
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="maxbudget" style={styles.label}>maxbudget</label>
            <input
              type="text"
              id="maxbudget"
              name="maxbudget"
              placeholder="Enter the maxbudget"
              required
              style={styles.input}
              onChange={(e) => setmaxbudget(e.target.value)}
            />
          </div>

          <button type="submit" style={styles.button}>Add Restaurant</button>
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

export default AddResto; // Fixed export name
