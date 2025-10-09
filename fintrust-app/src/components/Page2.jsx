import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // ✅ import useNavigate
import './Page2.css';
import headerImage from '../assets/page2.png'; // ✅ Apni header image path

const Page2 = () => {
  const navigate = useNavigate(); // ✅ hook initialize
  const [activeIndex, setActiveIndex] = useState(0);

  const options = [
    { icon: '📶', label: 'SIM Swap Detection' },
    { icon: '🖥️', label: 'Device Swap' },
    { icon: '🔢', label: 'Number Verification' },
    { icon: '🌍', label: 'Device Roaming' },
    { icon: '📞', label: 'Call Forwarding' },
  ];

  const handleOptionClick = (index) => {
    setActiveIndex(index);
  };

  return (
    <div className="container">
      {/* Header Image */}
      <div className="header-image">
        <img src={headerImage} alt="Header Illustration" className="illustration" />
      </div>

      {/* Options */}
      <div className="options">
        {options.map((option, index) => (
          <div
            key={index}
            className={`option ${activeIndex === index ? 'active' : ''}`}
            onClick={() => handleOptionClick(index)}
          >
            <div className="icon">{option.icon}</div>
            <div className="label">{option.label}</div>
          </div>
        ))}
      </div>

      {/* Pagination Dots */}
      <div className="pagination">
        {options.map((_, i) => (
          <span key={i} className={`dot ${i === activeIndex ? 'active' : ''}`}></span>
        ))}
      </div>

      {/* Next Button */}
      <button
        className="next-button"
        onClick={() => navigate("/page3")} // ✅ navigate to Page3.jsx
      >
        Next
      </button>
    </div>
  );
};

export default Page2;

