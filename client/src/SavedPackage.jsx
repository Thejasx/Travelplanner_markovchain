import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./App.css";

function SavedPackage() {
  const [packages, setPackages] = useState([]);
  const navigate = useNavigate();

  // Fetch saved packages when the component mounts
  useEffect(() => {
    const fetchSavedPackages = async () => {
      try {
        const response = await axios.get("http://localhost:3001/savedpackages");
        setPackages(response.data);
      } catch (error) {
        console.error("Error fetching saved packages:", error);
      }
    };

    fetchSavedPackages();
  }, []);

  return (
    <div className="saved-packages-container">
      <h1>Saved Packages</h1>
      {packages.length === 0 ? (
        <p>No saved packages available.</p>
      ) : (
        <ul className="package-list">
          {packages.map((pkg) => (
            <li key={pkg._id} className="package-item">
              <h3>📦 Package ID: {pkg._id}</h3>
              <p>📧 Email: <strong>{pkg.email}</strong></p>
              <p>👥 Companion: <strong>{pkg.companion}</strong></p>
              <p>⏳ Duration: <strong>{pkg.duration}</strong></p>

              {pkg.selectedRestaurants?.length > 0 && (
                <div className="restaurants-section">
                  <h4>🍽️ Selected Restaurants:</h4>
                  <ul>
                    {pkg.selectedRestaurants.map((restaurant, index) => (
                      <li key={index}>{restaurant}</li>
                    ))}
                  </ul>
                </div>
              )}

              {pkg.selectedHotels?.length > 0 && (
                <div className="hotels-section">
                  <h4>🏨 Selected Hotels:</h4>
                  <ul>
                    {pkg.selectedHotels.map((hotel, index) => (
                      <li key={index}>{hotel}</li>
                    ))}
                  </ul>
                </div>
              )}

              <Link to={`/viewpackage/${pkg.locationId}`} className="view-details-btn">
                View Details
              </Link>
            </li>
          ))}
        </ul>
      )}

      <button className="back-button" onClick={() => navigate("/")}>
        Go Back
      </button>
    </div>
  );
}

export default SavedPackage;
