import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import manaliImage from "./assets/newimg.webp"; // ✅ Import the image

const AdminPanel = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div style={{ display: "flex", height: "100vh", flexDirection: "column" }}>
      {/* Sidebar */}
      <div
        style={{
          width: isSidebarOpen ? "250px" : "60px",
          backgroundColor: "#043927",
          color: "white",
          paddingTop: "20px",
          position: "fixed",
          height: "100%",
          top: 0,
          left: 0,
          transition: "width 0.3s ease",
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}
      >
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          style={{
            background: "none",
            border: "none",
            color: "white",
            fontSize: "18px",
            cursor: "pointer",
            marginLeft: "10px",
          }}
        >
          ☰
        </button>
        <SidebarItem icon="fa-map-marker-alt" text="Add Place" onClick={() => navigate("/Addplace")} isOpen={isSidebarOpen} />
        <SidebarItem icon="fa-utensils" text="Add Restaurant" onClick={() => navigate("/addresto")} isOpen={isSidebarOpen} />
        <SidebarItem icon="fa-hotel" text="Add Hotel" onClick={() => navigate("/AddHotel")} isOpen={isSidebarOpen} />
        <SidebarItem icon="fa-solid fa-earth-americas" text="View places" onClick={() => navigate("/ViewPlace")} isOpen={isSidebarOpen} />
        <SidebarItem icon="fa-solid fa-utensils" text="View Restaurants" onClick={() => navigate("/ViewRes")} isOpen={isSidebarOpen} />
        <SidebarItem icon="fa-solid fa-hotel" text="View Hotels" onClick={() => navigate("/ViewHotel")} isOpen={isSidebarOpen} />
        <SidebarItem icon="fa-solid fa-message" text="View FeedBacks" onClick={() => navigate("/ViewFeedback")} isOpen={isSidebarOpen} />
        <SidebarItem icon="fa-right-from-bracket" text="logout" onClick={() => navigate("/logout")} isOpen={isSidebarOpen} />
      </div>

      {/* Content Area */}
      <div
        style={{
          marginLeft: isSidebarOpen ? "250px" : "60px",
          padding: "20px",
          width: "100%",
          backgroundImage: `url(${manaliImage})`, // ✅ Use imported image
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          height: "100vh",
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          textShadow: "2px 2px 4px rgba(213, 207, 207, 0.5)",
          transition: "margin-left 0.3s ease",
          position: "relative", // Allows absolute positioning of login box
        }}
      >
        {/* Login Box at Top Center */}
        <div
          style={{
            position:"fixed",
            top: "10%", // Move it to the top center
            left: "50%",
            transform: "translate(-50%, -50%)",
            background: "rgba(238, 223, 223, 0.7)",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "center",
          }}
        >
          <h1>Welcome to the Admin Panel</h1>
          <p>Click the buttons in the sidebar to add various items like places, restaurants, rooms, etc.</p>
        </div>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, text, onClick, isOpen }) => {
  return (
    <a
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        padding: "15px",
        textDecoration: "none",
        color: "white",
        fontSize: "16px",
        margin: "10px 0",
        transition: "background-color 0.3s",
        cursor: "pointer",
        justifyContent: isOpen ? "flex-start" : "center",
      }}
      onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#444")}
      onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
    >
      <i className={`fas ${icon}`} style={{ marginRight: isOpen ? "10px" : "0" }}></i>
      {isOpen && text}
    </a>
  );
};

export default AdminPanel;
