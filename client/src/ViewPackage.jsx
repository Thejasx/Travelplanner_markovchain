import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function ViewPackage() {
  const { locationId } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [places, setPlaces] = useState({
    image: "",
    location: "",
    latitude: "",
    longitude: "",
    details: "",
    minbudget: "",
    maxbudget: "",
    hotels: [],
    restaurants: [],
  });

  const [selectedDuration, setSelectedDuration] = useState("");
  const [selectedCompanion, setSelectedCompanion] = useState("");
  const [selectedRestaurants, setSelectedRestaurants] = useState([]);
  const [selectedHotels, setSelectedHotels] = useState([]);
  const [showMenus, setShowMenus] = useState({});
  const [email, setEmail] = useState("");

  const toggleMenu = (index) => {
    setShowMenus((prevState) => ({
      ...prevState,
      [index]: !prevState[index],
    }));
  };

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `http://localhost:3001/viewpackage/${locationId}`
        );
        setPlaces(response.data);
      } catch (error) {
        console.error("Error fetching the data:", error);
        setError("Failed to load package details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    if (locationId) {
      fetchLocation();
    }
  }, [locationId]);

  const handleRestaurantSelection = (restaurantId) => {
    setSelectedRestaurants((prev) =>
      prev.includes(restaurantId)
        ? prev.filter((id) => id !== restaurantId)
        : [...prev, restaurantId]
    );
  };

  const handleHotelSelection = (hotelId) => {
    setSelectedHotels((prev) =>
      prev.includes(hotelId)
        ? prev.filter((id) => id !== hotelId)
        : [...prev, hotelId]
    );
  };

  const handleProceed = async () => {
    if (!selectedDuration || !selectedCompanion || !email) {
      alert("Please fill in all fields before proceeding.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3001/submitpackage", {
        locationId,
        duration: selectedDuration,
        companion: selectedCompanion,
        email,
        selectedRestaurants,
        selectedHotels,
      });

      alert("Your booking has been submitted successfully!");
    } catch (error) {
      console.error("Error submitting the booking:", error);
      alert("An error occurred while submitting the package. Please try again.");
    }
  };

  if (loading) {
    return <div className="container">Loading package details...</div>;
  }

  if (error) {
    return <div className="container error">{error}</div>;
  }

  return (
    <div className="container">
      <div className="top-section">
        <div className="image-box">
          <img
            id="place-image"
            src={`http://localhost:3001/${places.image}`}
            alt={places.location}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "path/to/default-image.jpg";
            }}
          />
        </div>
        <div className="map-box">
          {places.latitude && places.longitude ? (
            <iframe
              title="Location Map"
              width="100%"
              height="100%"
              loading="lazy"
              src={`https://maps.google.com/maps?q=${places.latitude},${places.longitude}&z=15&output=embed`}
            />
          ) : (
            <p>Map not available</p>
          )}
        </div>
      </div>

      <hr />

      <h2>📍 Place Details</h2>
      <div className="place-card">
        <p>🏙️ Name: {places.location}</p>
        <p>📜 Details: {places.details}</p>
        <p>💰 Budget Range: {places.minbudget} - {places.maxbudget}</p>
        {places.latitude && places.longitude && (
          <>
            <p>🌍 Latitude: {places.latitude}</p>
            <p>🌍 Longitude: {places.longitude}</p>
          </>
        )}
      </div>

      <hr />

      <h2>⏳ Duration</h2>
      <div className="list-container">
        {["3-5 Days", "6-8 Days", "9-11 Days", "12-15 Days"].map((duration, index) => (
          <div className="list-item" key={index}>
            <label>
              <input
                type="radio"
                name="duration"
                value={duration}
                checked={selectedDuration === duration}
                onChange={(e) => setSelectedDuration(e.target.value)}
              />
              {duration}
            </label>
          </div>
        ))}
      </div>

      <hr />

      <h2>👥 Who is traveling with you?</h2>
      <div className="list-container">
        {["Couple", "Family", "Friends", "Solo"].map((option, index) => (
          <div className="list-item" key={index}>
            <label>
              <input
                type="radio"
                name="companions"
                value={option}
                checked={selectedCompanion === option}
                onChange={(e) => setSelectedCompanion(e.target.value)}
              />
              {option}
            </label>
          </div>
        ))}
      </div>

      <hr />

      <h2>📧 Email for Saving</h2>
      <div className="email-input">
        <label>
          Enter your email:
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your-email@example.com"
            style={{ width: "100%", height: "2rem" }}
            required
          />
        </label>
      </div>

      <hr />

      <h2>🍽️ Restaurants</h2>
      <div className="restaurant-container">
        {places.restaurants.length > 0 ? (
          <ul className="restaurant-list">
            {places.restaurants.map((restaurant, index) => (
              <li key={restaurant._id || index} className="restaurant-item" style={{ listStyleType: "none" }}>
                <label>
                  <input
                    type="checkbox"
                    checked={selectedRestaurants.includes(restaurant._id)}
                    onChange={() => handleRestaurantSelection(restaurant._id)}
                  />
                  {restaurant.RestaurantName} (Price: {restaurant.minbudget} - {restaurant.maxbudget})
                </label>

                <button 
                  onClick={() => toggleMenu(index)}
                  className="menu-toggle-btn"
                >
                  {showMenus[index] ? "Hide Menu" : "Show Menu"}
                </button>

                {showMenus[index] && restaurant.menu && (
                  <div className="menu-items">
                    <h5>Menu:</h5>
                    {restaurant.menu.split(",").map((item, idx) => (
                      <div key={idx} className="menu-item">
                        <label>
                          <input type="checkbox" value={item.trim()} />
                          {item.trim()}
                        </label>
                      </div>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p>No restaurants available.</p>
        )}
      </div>

      <hr />

      <h2>🏨 Hotels</h2>
      <div className="hotel-container">
        {places.hotels.length > 0 ? (
          <ul className="hotel-list">
            {places.hotels.map((hotel) => (
              <li key={hotel._id} className="hotel-item" style={{ listStyleType: "none" }}>
                <label>
                  <input
                    type="checkbox"
                    checked={selectedHotels.includes(hotel._id)}
                    onChange={() => handleHotelSelection(hotel._id)}
                  />
                  {hotel.HotelName} (Rating: {hotel.Rating}/5, Capacity: {hotel.MaxCapacity})
                </label>
              </li>
            ))}
          </ul>
        ) : (
          <p>No hotels available.</p>
        )}
      </div>

      <button
        className="proceed-btn"
        onClick={handleProceed}
        disabled={!selectedDuration || !selectedCompanion || !email}
      >
        Proceed
      </button>
    </div>
  );
}

export default ViewPackage;
