import React from "react";
import { RefreshCw, Fingerprint } from "lucide-react";
import "./Page7.css";

/**
 * 🔹 Reusable ScoreCard Component
 */
const ScoreCard = ({ title, value, unit, sizeClass = "text-5xl" }) => (
  <div className="score-card">
    <h3 className="score-title">{title}</h3>
    <div className="score-box">
      <p className="score-label">Score :</p>
      <div className="score-value">
        <span className={sizeClass}>{value}</span>
        {unit && (
          <span
            className={`ml-1 ${
              sizeClass === "text-6xl" ? "text-3xl" : "text-2xl"
            } font-light self-end text-white/80`}
          >
            {unit}
          </span>
        )}
      </div>
    </div>
  </div>
);

/**
 * 🌟 Page7 - Analysis Report Screen
 */
const Page7 = () => {
  const report = {
    analysisScore: 86,
    maxScore: 100,
    scamProbability: 12,
    riskFactor: "Low",
    riskDetail: "Safe – No suspicious activity",
  };

  return (
    <div className="page7-container">
      <div className="page7-content">
        {/* 🔹 Header */}
        <header className="page7-header">
          <Fingerprint size={32} className="fingerprint-icon" />
          <button className="refresh-btn" aria-label="Refresh report">
            <RefreshCw size={24} />
          </button>
        </header>

        {/* 🔹 Title */}
        <div className="page7-title-section">
          <h1 className="page7-title">Analysis Report</h1>
          <p className="page7-subtitle">
            Results generated securely by FraudNoMore APIs
          </p>
        </div>

        {/* 🔹 Score Sections */}
        <ScoreCard
          title="Analysis Score:"
          value={report.analysisScore}
          unit={`/${report.maxScore}`}
          sizeClass="text-6xl"
        />

        <ScoreCard
          title="Scam Probability:"
          value={report.scamProbability}
          unit="%"
          sizeClass="text-5xl"
        />

        {/* 🔹 Risk Factor Section */}
        <div className="risk-section">
          <h3 className="risk-title">Risk Factor:</h3>
          <div className="risk-box">
            <div className="risk-info">
              <span className="risk-dot"></span>
              <span className="risk-factor">{report.riskFactor}</span>
            </div>
            <p className="risk-factor-bold">{report.riskFactor}</p>
          </div>
          <p className="risk-detail">
            &rarr; <span>{report.riskDetail}</span>
          </p>
        </div>
      </div>

      {/* 🔹 Footer */}
      <footer className="page7-footer">
        © 2025 FraudNoMore · All rights reserved.
      </footer>
    </div>
  );
};

export default Page7;

