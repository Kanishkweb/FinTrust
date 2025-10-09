import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ import useNavigate
import "./Page1.css";
import illustration from "../assets/illustration.png";

export default function Page1() {
  const navigate = useNavigate(); // ✅ hook initialize

  return (
    <div className="page1">
      {/* Top Image */}
      <div className="image-container">
        <img src={illustration} alt="Fingerprint Illustration" className="illustration" />
      </div>

      {/* Feature Boxes */}
      <div className="feature-boxes">
        <div className="feature">
          <h2>• Professional & Confident</h2>
          <p>Secure Every SIM, Stop Every Scam</p>
        </div>
        <div className="feature">
          <h2>• Short & Impactful</h2>
          <p>Smarter Protection for a Safer Digital Life</p>
        </div>
        <div className="feature">
          <h2>• Analytical & Tech-savvy</h2>
          <p>AI-Powered Fraud Detection. Simplified.</p>
        </div>
      </div>

      {/* Next Button */}
      <div className="button-container">
        <button
          className="next-btn"  // CSS me next-btn already styled hai
          onClick={() => navigate("/page2")} // ✅ navigate to Page2.jsx
        >
          Next
        </button>
      </div>
    </div>
  );
}

