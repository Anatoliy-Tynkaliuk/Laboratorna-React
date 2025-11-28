import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (user === "Admin" && pass === "12345") {
      localStorage.setItem("auth", "true");
      navigate("/profile");
    } else {
      setError("Імʼя користувача або пароль введені невірно");
    }
  }

  return (
    <div className="login-page">
      <form className="login-box" onSubmit={handleSubmit}>
        <h2 className="login-title">Login</h2>

        <input
          type="text"
          placeholder="Admin"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          className="login-input"
        />

        <input
          type="password"
          placeholder="•••••"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          className="login-input"
        />

        <button type="submit" className="login-btn">Sign In</button>

        {error && <p className="login-error">{error}</p>}
      </form>
    </div>
  );
}
