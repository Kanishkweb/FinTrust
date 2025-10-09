import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // ✅ import useNavigate
import './Page4.css';
import googleIcon from '../assets/gmail.png';
import linkedinIcon from '../assets/link.png';
import facebookIcon from '../assets/fab.png';
import headerImage from '../assets/page4-header.png';

const Page4 = () => {
  const navigate = useNavigate();   // ✅ initialize navigate
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = (e) => {
    e.preventDefault();
    console.log('Sign Up attempted:', { email, password });

    // ✅ Navigate to Page5
    navigate('/page5');
  };

  const handleSocialLogin = (provider) => {
    console.log(`Continue with ${provider}`);
    // You can also navigate after social login if needed
  };

  return (
    <div className="page4-container">
      <div className="page4-card">
        {/* Header Image */}
        <div className="header-image">
          <img src={headerImage} alt="Header" />
        </div>

        {/* Title */}
        <h1 className="page4-title">Sign in to Stay One Step Ahead of Fraud</h1>

        {/* Form */}
        <form className="page4-form" onSubmit={handleSignUp}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="signup-btn">Sign Up</button>
        </form>

        {/* Separator */}
        <div className="separator">
          <span>Or Continue with</span>
        </div>

        {/* Social Buttons */}
        <div className="social-buttons">
          <img src={googleIcon} alt="Google" onClick={() => handleSocialLogin('Google')} />
          <img src={linkedinIcon} alt="LinkedIn" onClick={() => handleSocialLogin('LinkedIn')} />
          <img src={facebookIcon} alt="Facebook" onClick={() => handleSocialLogin('Facebook')} />
        </div>

        {/* Login Link */}
        <p className="login-link">
          Already have an account? <a href="#">Login In</a>
        </p>
      </div>
    </div>
  );
};

export default Page4;
