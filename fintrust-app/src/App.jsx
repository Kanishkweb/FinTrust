import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/navbar";
import KYCUpload from "./components/KYCUpload";
import OnboardingForm from "./components/OnboardingForm";
import FraudCheck from "./components/FraudCheck";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [fraudResult, setFraudResult] = useState(null);

  const handleVerify = (phone) => {
    console.log("Verifying phone:", phone);
    setFraudResult({ simSwap: false, locationMatch: true, kycValid: false }); // mock
  };

  const handleKYC = (file) => {
    console.log("KYC uploaded:", file);
    setFraudResult((prev) => ({ ...prev, kycValid: true }));
  };

  return (
    <>
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<OnboardingForm onVerify={handleVerify} />} />
        <Route path="/kyc" element={<KYCUpload onSubmit={handleKYC} />} />
        <Route
          path="/fraud"
          element={<FraudCheck fraudResult={fraudResult} />}
        />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
    </>
  );
}
