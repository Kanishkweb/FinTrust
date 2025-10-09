import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Page5.css';

const Page5 = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const navigate = useNavigate(); // 🔹 navigate hook

  const handleFetchNumber = () => {
    alert("Fetching current call number...");
  };

  const handleSubmit = () => {
    if (phoneNumber.trim() === '') {
      alert('Please enter your phone number.');
    } else {
      alert(`Submitted number: ${phoneNumber}`);
      navigate('/page6'); // 🔹 Page6.jsx pe redirect
    }
  };

  return (
    <div className="verify-container">
      <div className="top-bar">
        <div className="fingerprint-icon">
          <span role="img" aria-label="fingerprint">🧬</span>
        </div>
        <div className="arrow-icon">
          <span role="img" aria-label="arrow">➡️</span>
        </div>
      </div>

      <h2 className="verify-title">Verify Your Mobile Number</h2>
      <p className="verify-subtitle">Enter manually or fetch automatically</p>

      <button className="fetch-button" onClick={handleFetchNumber} disabled>
        Fetch Current Call Number
      </button>

      <div className="or-separator">OR</div>

      <input
        type="text"
        className="input-field"
        placeholder="Enter Your Number"
        value={phoneNumber}
        onChange={(e) => setPhoneNumber(e.target.value)}
      />

      <button className="submit-button" onClick={handleSubmit}>
        Submit
      </button>

      <p className="footer-note">
        Your data is securely processed and never shared.
      </p>
    </div>
  );
};

export default Page5;
