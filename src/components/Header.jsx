
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Header.css";

function Header() {
  const navigate = useNavigate();

  // check user login (session storage)
  const user = sessionStorage.getItem("user");

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="header">
      
      {/* Logo */}
      <h2 className="logo">Mood Tracker 😊</h2>

      {/* Navigation */}
      <nav>
        <Link to="/">Home</Link>
        {user && <Link to="/dashboard">Dashboard</Link>}
      </nav>

      {/* Right side buttons */}
      <div className="auth-buttons">
        {!user ? (
          <>
            <button onClick={() => navigate("/login")}>Login</button>
            <button className="register" onClick={() => navigate("/register")}>
              Register
            </button>
          </>
        ) : (
          <button className="logout" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>

    </header>
  );
}

export default Header;