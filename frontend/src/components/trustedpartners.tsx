
import React from "react";
import "./trustedpartners.css";

const TrustedPartners: React.FC = () => {
  return (
    <section className="trusted-partners">

      {/* Top Section */}
      <div className="trusted-top">

        {/* Left Content */}
        <div className="trusted-intro">
          <h3>
            TRUSTED BY GLOBAL LEADERS TO
            <br />
            DRIVE GROWTH AND INNOVATION
          </h3>

          <a href="#customer-stories" className="customer-link">
            See customer stories <span>→</span>
          </a>
        </div>

        {/* Partner Logos */}
        <div className="partner-logos">

          <div className="partner-logo air-canada">
            <span className="air-icon">✺</span>
            <span>AIR CANADA</span>
          </div>

          <div className="partner-logo td-bank">
            <span className="td-box">TD</span>
            <span>Bank</span>
          </div>

          <div className="partner-logo dell">
            <span className="dell-symbol">◈</span>
            <span>
              <strong>DELL</strong>Technologies
            </span>
          </div>

          <div className="partner-logo money">
            <span className="money-symbol">ℳ</span>
            <span className="virgin-circle">Virgin</span>
            <span>ONEY</span>
          </div>

          <div className="partner-logo telus">
            <span className="telus-symbol">〰</span>
            <strong>TELUS</strong>
          </div>

        </div>
      </div>

      {/* Hero Content */}
      <div className="trusted-hero">
        <h1>
          Analyze, automate, and
          <br />
          innovate with the power of AI
        </h1>

        <p>
          Prevent problems, automate workflows, and deliver better,
          more secure software faster.
        </p>

        <a href="#platform" className="explore-button">
          Explore the platform
        </a>
      </div>

    </section>
  );
};

export default TrustedPartners;
