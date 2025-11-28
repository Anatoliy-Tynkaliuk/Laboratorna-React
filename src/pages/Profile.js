import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();

  function logout() {
    localStorage.setItem("auth", "false");
    navigate("/");
  }

  return (
    <div className="profile-wrapper">
      <div className="profile-card">
        <h1>Welcome, Admin!</h1>
        <p>You have successfully logged in to your profile page.</p>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}
