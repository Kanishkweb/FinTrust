import React from "react";
<<<<<<< HEAD
import { useNavigate } from "react-router-dom"; // ✅ import hook
import './Home.css';
import fingerprintIcon from "../assets/ellipse-1.svg";

const Home = () => {
  const navigate = useNavigate(); // ✅ initialize

  const paginationDots = [true, false, false, false];

  return (
    <main className="main-container">
      {/* Title */}
      <header className="title-container">
        <h1 className="title">
          FraudNoMore <span role="img" aria-label="wave">👋</span>
        </h1>
      </header>

      {/* Fingerprint Icon */}
      <div className="fingerprint-container">
        <img src={fingerprintIcon} alt="Fingerprint Icon" className="fingerprint-icon" />
      </div>

      {/* Tagline */}
      <section className="tagline-container">
        <p>Stay Secure</p>
        <p>Stay Connected</p>
        <p>Stay Ahead</p>
      </section>

      {/* Pagination Dots */}
      {/* <nav className="pagination-container" aria-label="Pagination dots">
        {paginationDots.map((isActive, idx) => (
          <span key={idx} className={`dot ${isActive ? "active" : ""}`} />
        ))}
      </nav> */}

      {/* Next Button */}
      <div className="button-container">
        <button className="next-button" onClick={() => navigate("/page1")}>
          Next
        </button>
      </div>
    </main>
  );
};

export default Home;
=======
import ellipse1 from "../assets/ele1.svg";
import ellipse2 from "../assets/ele2.svg";
import vector from "../assets/vector.svg";

export const IphoneProMax = () => {
  const paginationDots = [
    { id: 1, active: true },
    { id: 2, active: false },
    { id: 3, active: false },
    { id: 4, active: false },
  ];

  return (
    <main className="bg-[linear-gradient(358deg,rgba(0,0,0,1)_0%,rgba(32,128,28,1)_100%)] w-full min-w-[440px] min-h-[956px] relative">
      {/* Background Ellipses */}
      <img
        className="absolute top-0 left-0 w-[190px] h-[218px]"
        alt=""
        src={ellipse1}
        aria-hidden="true"
      />

      <img
        className="absolute top-[786px] left-[266px] w-[174px] h-[170px]"
        alt=""
        src={ellipse2}
        aria-hidden="true"
      />

      {/* Header */}
      <header className="absolute top-[108px] left-[calc(50%-143px)] w-[308px] h-[47px]">
        <h1 className="absolute top-0 left-[calc(50%-154px)] opacity-[0.79] font-semibold text-white text-[38.9px] tracking-[0] leading-[normal] font-inter">
          FraudNoMore
        </h1>
        <span
          className="absolute top-[3px] left-[265px] font-semibold text-black text-[38.9px] leading-[normal]"
          aria-label="waving hand"
        >
          👋
        </span>
      </header>

      {/* Center Image */}
      <figure
        className="absolute top-[268px] left-[calc(50%-134px)] w-[269px] h-[269px] aspect-square"
        aria-label="Fingerprint security icon"
      >
        <img
          className="absolute w-[75%] h-[75%] top-[8.33%] left-[8.33%]"
          alt="Fingerprint security icon"
          src={vector}
        />
      </figure>

      {/* Text Section */}
      <section className="absolute top-[613px] left-[calc(50%-149px)] opacity-[0.79] font-semibold text-white text-[35.9px] leading-[normal] font-inter">
        <p>
          Stay Secure.
          <br />
          Stay Connected.
          <br />
          Stay Ahead
        </p>
      </section>

      {/* Pagination Dots */}
      <nav
        className="inline-flex items-center gap-[5px] absolute top-[780px] left-[calc(50%-45px)]"
        aria-label="Onboarding progress"
      >
        {paginationDots.map((dot) => (
          <div
            key={dot.id}
            className={`relative ${dot.active ? "w-[25px]" : "w-[17px]"} h-1.5 ${
              dot.active ? "bg-[#1f801c]" : "bg-[#1f801c6b]"
            } rounded-[6.5px]`}
            role="presentation"
            aria-current={dot.active ? "step" : undefined}
          />
        ))}
      </nav>

      {/* Next Button */}
      <button
        className="absolute top-[815px] left-[calc(50%-164px)] w-[329px] h-[50px] bg-[#1f801c] rounded-[10px]"
        type="button"
        aria-label="Next step"
      >
        <span className="absolute top-[9px] left-[calc(50%-26px)] opacity-[0.79] font-semibold text-black text-[27.3px] leading-[normal] font-inter">
          Next
        </span>
      </button>
    </main>
  );
};
>>>>>>> 23c33712f62b4aa73d06abae277c3f6411efad50
