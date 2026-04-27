import React from "react";
import { useNavigate } from "react-router-dom";

export default function Success() {
  const navigate = useNavigate();

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      fontFamily: "sans-serif"
    }}>
      <h1 style={{ color: "green" }}>✅ Saved Successfully!</h1>

      <p>Your mood has been saved.</p>

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => navigate("/")}
          style={{ marginRight: "10px" }}
        >
          ➕ Add New
        </button>

        <button onClick={() => navigate("/list")}>
          📋 View List
        </button>
      </div>
    </div>
  );
}