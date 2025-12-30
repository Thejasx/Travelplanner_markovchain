import React from "react";
import { Link } from "react-router-dom";
import "./App.css";
import "./assets/app.css";
import goaImage from "./assets/goa.jpg";
import Varnasiimage from "./assets/wp6612913.jpg";
import kashmirimage from "./assets/Kashmir.jpg";
import manaliimage from "./assets/manali.jpg";
import delhiimage from "./assets/delhi.avif";
import Jaipurimage from "./assets/Jaipur-47.jpg";
import Agraimage from "./assets/aagra.jpg";
import Lehimage from "./assets/leh.jpg";
import mysoreimage from "./assets/mysuru.jpg";
import Chikkamagaluruimage from "./assets/chik.jpg";
import Hyderabadimage from "./assets/hyd.jpg";
import "@fortawesome/fontawesome-free/css/all.min.css";


function Home() {
  return (
    <div className="home-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <ul className="nav-links">
          <li><a href="services.html">Services</a></li>
          <li><a href="maps.jsx">Maps</a></li>
          <li><a href="place.html">Places</a></li>
          <li><a href="login.html">Account</a></li>
          <li><Link to="/login" className="btn-login">Login</Link></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <h1>Explore the World with Us</h1>
        <p>Discover the best travel destinations and exclusive deals</p>
      </header>

      {/* Packages Section */}
      <section className="packages">
        <section className="marquee"><h1>Packages We Offer</h1></section>
        <hr />
        <p>
          We provide a variety of holiday packages tailored for different travel
          preferences. From breathtaking hill stations to vibrant cities, we cater
          to every traveler's needs.
        </p>
        <hr />
        <div className="package-list">
          {[{ img: kashmirimage, title: "Kashmir", desc: "Explore scenic destinations like Srinagar, Gulmarg, Pahalgam." },
            { img: manaliimage, title: "Manali", desc: "Visit Solang Valley, Rohtang Pass, and experience adventure sports." },
            { img: delhiimage, title: "Delhi", desc: "Explore historic sites like India Gate, Red Fort, and Lotus Temple." }].map((pkg, index) => (
              <div className="package-card" key={index}>
                <img src={pkg.img} alt={pkg.title} className="package-img" />
                <h3>{pkg.title}</h3>
                <p>{pkg.desc}</p>
                
              </div>
          ))}
        </div>
      </section>

      {/* Available Packages Section */}
      <section className="packages">
        <h1>Available Packages</h1>
        <hr />
        <p>
          We offer thrilling adventures, luxurious retreats, and family-friendly
          vacations.
        </p>
        <hr />
        <div className="card-container">
          {[{ img: goaImage, title: "Goa", price: "3000" },
            { img: Varnasiimage, title: "Varanasi", price: "3000" },
            { img: Jaipurimage, title: "Jaipur", price: "3000" },
            { img: Agraimage, title: "Agra", price: "3000" },
            { img: Lehimage, title: "Leh", price: "3000" },
            { img: mysoreimage, title: "Mysore", price: "3000" },
            { img: Chikkamagaluruimage, title: "Chikkamagaluru", price: "3000" },
            { img: Hyderabadimage, title: "Hyderabad", price: "3000" }].map((pkg, index) => (
              <div className="card" key={index}>
                <img src={pkg.img} alt={pkg.title} className="card-img" />
                <div className="card-content">
                  <h5>{pkg.title}</h5>
                  <p>Explore {pkg.title} in ₹{pkg.price}</p>
                  <button className="btn">Read More</button>
                </div>
              </div>
          ))}
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer">
        <h4>About Us</h4>
        <p>
          We turn travel dreams into reality. Whether you're planning a relaxing
          getaway, an adventure, or a cultural escape, we're here to design
          personalized travel experiences that suit your needs.
        </p>
        <div className="social-icons">
          <i className="fab fa-facebook"></i>
          <i className="fab fa-instagram"></i>
          <i className="fab fa-linkedin"></i>
          <i className="fab fa-google"></i>
        </div>
        <p>Made with <i className="fas fa-heart"></i> by Team Travel Planner</p>
      </footer>
      <div className="copyright">
        <p>&copy; 2024 Travel Planner</p>
      </div>
    </div>
  );
}

export default Home;