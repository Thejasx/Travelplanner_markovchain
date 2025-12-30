import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; 
import "./App.css";
import axios from "axios";

function LoginUser() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate(); 

    const Submit = (e) => {
        e.preventDefault();
        axios.post("http://localhost:3001/login", { email, password })
            .then(response => {
                if (response.data.role === "admin") {  
                    navigate("/homedash"); 
                } else {
                    navigate("/userdash");  
                }
            })
            .catch(err => console.log(err));
    };
     

    return (
        <div className="login">
            <div className="login-container">
                <h1>Login</h1>
                <form method="post" onSubmit={Submit}>
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        required
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        required
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button type="submit">Sign In</button>
                </form>
                <div className="register">
                    <p>
                        Don't have an account? <Link to="/register">Register</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default LoginUser;
