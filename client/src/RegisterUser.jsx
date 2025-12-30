import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./App.css";
import axios from "axios";



function RegisterUser() {
    const [name, setName ] = useState()
    const [email, setEmail ] = useState()
    const [password, setPassword ] = useState()
    const navigate = useNavigate()

    const Submit = (e) => {
        e.preventDefault();
        axios.post("http://localhost:3001/register", {name,email,password})
        .then(result =>{
            console.log(result)
            navigate('/login')
        })
        .catch (err => console.log(err))
    }
    return (
        <div className="login">
            <div className="login-container">
                <h1>SignUp</h1>
                <form method="post" onSubmit={Submit}>
                <input type="Username" name="Username" placeholder="Username" required 
                onChange={(e) => setName(e.target.value)}/>
                    <input type="email" name="email" placeholder="Email" required
                    onChange={(e) => setEmail(e.target.value)} />
                    <input type="password" name="password" placeholder="Password" required
                    onChange={(e) => setPassword(e.target.value)} />
                    <button type="submit">SignUp</button>
                </form>
            
            </div>
        </div>
    );
}

export default RegisterUser;
