import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function RestoUpdate() {
  const navigate = useNavigate();
  const { RestoId } = useParams(); // Get RestoId from URL

  const [resto, setResto] = useState({
    location: "",
    RestaurantName: "",
    menu: "",
    minbudget: "",
    maxbudget: "",
  });

  useEffect(() => {
    const fetchResto = async () => {
      try {
        const response = await axios.get(`http://localhost:3001/Restoupdate/${RestoId}`); 
        setResto(response.data); 
      } catch (error) {
        console.error("Error fetching the data:", error);
      }
    };

    fetchResto();
  }, [RestoId]); // Fetch when RestoId changes

  const handleChange = (e) => {
    setResto({ ...resto, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:3001/Restoupdate/${RestoId}`, resto); // Corrected endpoint
      alert("Restaurant updated successfully!");
      navigate("/ViewRes"); // Redirect to restaurant list
    } catch (error) {
      console.error("Error updating restaurant:", error);
    }
  };

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <h1 style={styles.heading}>Update a Restaurant</h1>
        <form onSubmit={handleSubmit}>
          {["location", "RestaurantName", "menu", "minbudget", "maxbudget"].map((field) => (
            <div key={field} style={styles.formGroup}>
              <label style={styles.label}>
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              <input
                type="text"
                name={field}
                value={resto[field] || ""}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>
          ))}
          <button style={styles.button} type="submit">Update Restaurant</button>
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

export default RestoUpdate;
