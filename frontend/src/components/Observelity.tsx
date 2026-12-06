import React from "react";
import "../styles/Observelity.css";

const Observelity: React.FC = () => {
  return (
    <section className="observelity-section">
      <div className="observelity-container">

        <div className="observelity-content">
          <h1 className="observelity-quote">
            "The future of observability is{" "}
            <strong>preventive and autonomous</strong>, using
            deterministic AI and AI agents to coordinate actions
            across cloud platforms, developer tools, and IT
            service management."
          </h1>

          <p className="observelity-author">
            <strong>- Stephen Elliot,</strong>{" "}
            Group Vice President at IDC
          </p>

          <p className="observelity-description">
            See how we’re making this possible with the introduction
            of Dynatrace Intelligence at Perform 2026.
          </p>

          <a href="#" className="observelity-button">
            Learn more
          </a>
        </div>

        <div className="observelity-image-wrapper">
          <img
            src="/observability-image.png"
            alt="Observability AI illustration"
            className="observelity-image"
          />
        </div>

      </div>
    </section>
  );
};

export default Observelity;