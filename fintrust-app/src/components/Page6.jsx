import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import for navigation
import "./Page6.css";

const Page6 = () => {
  const [dots, setDots] = useState("");
  const navigate = useNavigate(); // ✅ Navigation hook

  // 🔹 Dot Animation
  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length < 3 ? prev + "." : ""));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // 🔹 Redirect to Page7 after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/page7"); // ✅ route to Page7.jsx
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="page6-container">
      {/* 🔹 Mock Status Bar */}
      <div className="status-bar">
        <span>12:50</span>
        <div className="status-icons">
          <div className="icon-box"></div>
          <div className="icon-box"></div>
        </div>
      </div>

      {/* 🔹 Main Content */}
      <div className="content-wrapper">
        <h1 className="page6-title">
          Analyzing Your Data<span className="dots">{dots}</span>
        </h1>
        <p className="page6-subtitle">
          Please wait while we securely analyze your number using
          <strong> FraudNoMore APIs</strong>.
        </p>

        {/* 🔹 Loading Spinner */}
        <div className="spinner"></div>
      </div>

      {/* 🔹 Footer */}
      <footer className="footer-text">
        Your data is securely processed and never shared.
      </footer>
    </div>
  );
};

export default Page6;


