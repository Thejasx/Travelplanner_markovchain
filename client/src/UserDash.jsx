import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./assets/user.css";
import goaImage from "./assets/goa.jpg";
import Varnasiimage from "./assets/wp6612913.jpg";
import Jaipurimage from "./assets/Jaipur-47.jpg";

function UserDash() {
  const navigate = useNavigate();
  const [locations, setLocations] = useState([]);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! How can I assist with your travel plans?", sender: "bot" },
  ]);
  const [userInput, setUserInput] = useState("");

  // Fetch locations on component load
  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const response = await axios.get("http://localhost:3001/userdash");
        setLocations(response.data);
      } catch (error) {
        console.error("Error fetching the data:", error);
      }
    };
    fetchLocations();
  }, []);

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };

  const sendMessage = async () => {
    if (userInput.trim() === "") return;

    const newMessages = [...messages, { text: userInput, sender: "user" }];
    setMessages(newMessages);
    setUserInput("");

    try {
      const response = await axios.post("http://localhost:5000/chat", {
        message: userInput,
      });

      const botResponse = response.data.response;
      setMessages((prevMessages) => [
        ...prevMessages,
        { text: botResponse, sender: "bot" },
      ]);
    } catch (error) {
      console.error("Error fetching bot response:", error);
      setMessages((prevMessages) => [
        ...prevMessages,
        { text: "Sorry, there was an error.", sender: "bot" },
      ]);
    }
  };

  // State for trip simulation
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [duration, setDuration] = useState("");
  const [path, setPath] = useState("");
  const [error, setError] = useState("");

  const handleSimulate = async () => {
    if (!from || !to || !duration) {
      setError("Please fill out all fields.");
      return;
    }
    setError("");

    try {
      const response = await axios.post("http://localhost:5000/simulate", {
        from,
        to,
        duration: parseInt(duration),
      });

      setPath(response.data.path);
    } catch (error) {
      console.error("Error simulating path:", error);
      setError("Failed to simulate path. Please try again.");
    }
  };

  return (
    <div>
      <div className="homeimage">
        <nav>
          <ul>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/maps">Maps</Link></li>
            <li><Link to="/places">Places</Link></li>
            <li><Link to="/userfeedback">Feedback</Link></li>
            <li><Link to="/saved" className="btnLogin-popup">Saved</Link></li>
            <Link to="/logout" className="btnLogin-popup">Logout</Link>
          </ul>
        </nav>
      </div>

      <div className="container">
        <h1>Plan your trip</h1>

        <div className="input-group-row">
          <div className="input-group">
            <label htmlFor="from">From</label>
            <input
              type="text"
              id="from"
              placeholder="Cochin, India (COK)"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label htmlFor="to">To</label>
            <input
              type="text"
              id="to"
              placeholder="Destination"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
          </div>
        </div>

        <div className="input-group-row">
          <div className="input-group">
            <label htmlFor="days">Duration</label>
            <input
              type="number"
              id="days"
              placeholder="Days"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            />
          </div>
        </div>

        <button className="search-button" onClick={handleSimulate}>Search</button>

        {error && <p className="error">{error}</p>}

        {path && (
          <div className="result">
            <h2>Predicted Path:</h2>
            <p>{path}</p>
            <p>
              <a 
                href={`https://www.google.com/maps/dir/${from},+India/${to},+India`}
                style={{ color: "#01b9b9" }}
                target="_blank"
                >
                Show path on maps
                </a>
            </p>
          </div>
        )}
      </div>

      <section className="packages">
        <h1>Packages we offer</h1>
        <hr />
        <div className="row">
          {locations.map((location, index) => (
            <div key={index} className="packages-col">
              <img
                src={`http://localhost:3001/${location.image}`}
                alt={location.location || "Default Image"}
              />
              <h3>{location.location}</h3>
              <p>{location.details}</p>
              <Link to={`/viewpackage/${location._id}`} className="btn">
                Book Now
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="footer">
        <h4>About us</h4>
        <p>
          We turn travel dreams into reality. Whether you're planning a relaxing getaway, 
          an adventurous journey, or a cultural escape, we're here to design personalized travel experiences.
        </p>
      </section>

      {/* Chat Icon */}
      <div className="chat-icon" onClick={toggleChat}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/6569/6569264.png"
          alt="Chat Icon"
        />
      </div>

      {/* Chat Window */}
      {isChatOpen && (
        <div className="chat-container">
          <div className="chat-header">Trippy</div>
          <div className="chat-box">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`message ${
                  msg.sender === "user" ? "user-message" : "bot-message"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>
          <div className="chat-input">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Ask about your trip..."
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
            <style jsx>{`
        .chat-icon {
          position: fixed;
          bottom: 20px;
          right: 20px;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          cursor: pointer;
          background: #01b9b9;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: transform 0.3s ease-in-out, background 0.3s ease;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
        }

        .chat-icon:hover {
          transform: scale(1.1);
          background: #019494;
        }

        .chat-icon img {
          width: 40px;
          height: 40px;
          filter: invert(1);
        }

        .chat-container {
          width: 320px;
          background: white;
          border-radius: 15px;
          position: fixed;
          bottom: 80px;
          right: 20px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease-in-out;
          overflow: hidden;
        }

        .chat-header {
          background: #01b9b9;
          color: white;
          padding: 15px;
          text-align: center;
          font-weight: bold;
          font-size: 18px;
          border-top-left-radius: 15px;
          border-top-right-radius: 15px;
        }

        .chat-box {
          height: 320px;
          overflow-y: auto;
          padding: 15px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          background: #f9f9f9;
          scrollbar-width: thin;
          scrollbar-color: #ccc transparent;
        }

        .chat-box::-webkit-scrollbar {
          width: 6px;
        }

        .chat-box::-webkit-scrollbar-thumb {
          background: #ccc;
          border-radius: 10px;
        }

        .message {
          padding: 12px;
          border-radius: 12px;
          max-width: 80%;
          word-wrap: break-word;
          font-size: 14px;
        }

        .user-message {
          background: rgb(10, 141, 167);
          color: white;
          align-self: flex-end;
          border-bottom-right-radius: 3px;
        }

        .bot-message {
          background: #ececec;
          color: black;
          align-self: flex-start;
          border-bottom-left-radius: 3px;
        }

        .chat-input {
          display: flex;
          align-items: center;
          padding: 10px;
          background: white;
          border-top: 1px solid #ddd;
        }

        .chat-input input {
          flex: 1;
          padding: 10px;
          border: none;
          border-radius: 8px;
          outline: none;
          font-size: 14px;
          background: #f5f5f5;
        }

        .chat-input button {
          margin-left: 8px;
          padding: 10px 14px;
          border: none;
          background: #01b9b9;
          color: white;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.3s ease-in-out;
        }

        .chat-input button:hover {
          background: #019494;
        }

        /* Responsive styles */
        @media (max-width: 480px) {
          .chat-container {
            width: 90%;
            right: 5%;
            bottom: 70px;
          }

          .chat-box {
            height: 250px;
          }

          .chat-input input {
            font-size: 12px;
          }
        }
      `}</style>
    </div>
  );
}

export default UserDash;
