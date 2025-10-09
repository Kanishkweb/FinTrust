import React from 'react';
import { useNavigate } from 'react-router-dom'; // ✅ import navigation
import "./Page3.css";
import headerImage from '../assets/page3.png'; // 🔹 apna image yahan

const Page3 = () => {
  const navigate = useNavigate(); // ✅ useNavigate hook

  return (
    <div className="terms-container">
      {/* Title */}
      <h1 className="terms-title">
        FraudNoMore
        <br />
        Terms of Use
      </h1>

      {/* Header / Illustration Image */}
      <div className="terms-image">
        <img src={headerImage} alt="Header Illustration" className="illustration" />
      </div>

      {/* Terms Text */}
      <div className="terms-text">
        <p>
          Welcome to FraudNoMore — a platform that helps detect and prevent telecom fraud like SIM swaps and unauthorized call forwarding.
          By using this platform, you agree to follow these simple terms:
        </p>
        <ol>
          <li>
            <strong>Use Responsibly</strong><br />
            Use the platform only for legal and authorized purposes. Don’t misuse or share system data.
          </li>
          <li>
            <strong>Data Protection</strong><br />
            We collect limited telecom data only to detect fraud. Your information is kept safe and never shared or sold.
          </li>
          <li>
            <strong>API Usage</strong><br />
            The APIs provided (SIM Swap, Device Swap, Number Verification, Device Roaming, Call Forwarding) are for secure and ethical use only.
          </li>
          <li>
            <strong>Accuracy</strong><br />
            FraudNoMore provides alerts and analytics based on real-time data.
          </li>
        </ol>
      </div>

      {/* Continue Button */}
      <button
        className="continue-button"
        onClick={() => navigate("/page4")} // ✅ navigate to Page4
      >
        Continue
      </button>
    </div>
  );
};

export default Page3;


