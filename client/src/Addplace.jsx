import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Addplace() {
  const [path, setPath] = useState(null); // Keep file as null initially
  const [location, setLocation] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [details, setDetails] = useState("");
  const [minbudget, setMinbudget] = useState("");
  const [maxbudget, setMaxbudget] = useState("");
  const navigate = useNavigate();

  const Submit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("path", path); // Append file
    formData.append("location", location);
    formData.append("latitude", parseFloat(latitude)); // Ensure it's a float
    formData.append("longitude", parseFloat(longitude)); // Ensure it's a float
    formData.append("details", details);
    formData.append("minbudget", parseFloat(minbudget)); // Ensure it's a float
    formData.append("maxbudget", parseFloat(maxbudget)); // Ensure it's a float

    axios
      .post("http://localhost:3001/Addplace", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((result) => {
        console.log(result);
        navigate("/homedash");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <h1 style={styles.heading}>Add a New Place</h1>
        <form onSubmit={Submit} encType="multipart/form-data">
          <div style={styles.formGroup}>
            <h2 style={styles.subHeading}>Location</h2>
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="path" style={styles.label}>Path</label>
            <input
              type="file"
              id="path"
              name="path"
              accept=".png, .jpg, .jpeg"
              required
              style={styles.input}
              onChange={(e) => setPath(e.target.files[0])} // Update the path state with the file
            />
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
            <label htmlFor="latitude" style={styles.label}>Latitude</label>
            <input
              type="text"
              id="latitude"
              name="latitude"
              placeholder="Enter Latitude"
              required
              style={styles.input}
              onChange={(e) => setLatitude(e.target.value)}
            />
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="longitude" style={styles.label}>Longitude</label>
            <input
              type="text"
              id="longitude"
              name="longitude"
              placeholder="Enter Longitude"
              required
              style={styles.input}
              onChange={(e) => setLongitude(e.target.value)}
            />
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="details" style={styles.label}>Details</label>
            <textarea
              id="details"
              name="details"
              placeholder="Enter details about the place"
              required
              style={{ ...styles.input, height: "100px", resize: "none" }}
              onChange={(e) => setDetails(e.target.value)}
            />
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="minbudget" style={styles.label}>Min Budget</label>
            <input
              type="number"
              id="minbudget"
              name="minbudget"
              placeholder="Enter the minimum budget"
              required
              style={styles.input}
              onChange={(e) => setMinbudget(e.target.value)}
            />
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="maxbudget" style={styles.label}>Max Budget</label>
            <input
              type="number"
              id="maxbudget"
              name="maxbudget"
              placeholder="Enter the maximum budget"
              required
              style={styles.input}
              onChange={(e) => setMaxbudget(e.target.value)}
            />
          </div>

          <button type="submit" style={styles.button}>Add Place</button>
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

export default Addplace;
