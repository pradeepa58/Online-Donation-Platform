import React, { useState } from "react";
import axios from "axios";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
  if (!email || !password) {
    alert("All fields are required ❌");
    return;
  }

  try {
    const res = await axios.post(
      "http://localhost:5000/api/users/login",
      {
        email,
        password,
      }
    );

    // Save token
    localStorage.setItem("token", res.data.token);

    alert("Login successful ✅"); // 🔥 changed

    // Optional redirect
    // window.location.href = "/home";

  } catch (error) {
    alert("Invalid credentials ❌");
  }
};

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login</h2>

        {message && <p className="message">{message}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
};

export default Login;