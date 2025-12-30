import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function HotelUpdate() {
  const navigate = useNavigate();
  const { HotelId } = useParams(); // Get HotelId from URL

  const [Hotel, setHotel] = useState({
    location: "",
    HotelName: "",
    Rateing: "",
    MaxCapacity: "",
    Rate: "",
  });

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const response = await axios.get(`http://localhost:3001/Hotelupdate/${HotelId}`);
        setHotel(response.data);
      } catch (error) {
        console.error("Error fetching the data:", error);
      }
    };

    fetchHotel();
  }, [HotelId]);

  const handleChange = (e) => {
    setHotel({ ...Hotel, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:3001/Hotelupdate/${HotelId}`, Hotel); // Fixed HTTP method
      alert("Hotel updated successfully!");
      navigate("/ViewHotel"); // Redirect after successful update
    } catch (error) {
      console.error("Error updating Hotel:", error);
    }
  };

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <h1 style={styles.heading}>Update a Hotel</h1> {/* Fixed heading */}
        <form onSubmit={handleSubmit}>
          {["location", "HotelName", "Rating","MaxCapacity", "Rate"].map((field) => (
            <div key={field} style={styles.formGroup}>
              <label style={styles.label}>
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              <input
                type="text"
                name={field}
                value={Hotel[field] || ""}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>
          ))}
          <button style={styles.button} type="submit">Update Hotel</button> {/* Fixed button text */}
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

export default HotelUpdate;
