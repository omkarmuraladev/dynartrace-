"use client";

import React, { useState } from "react";
import "./trustedpartners.css";

const platformItems = [
  {
    title: "AI Observability",
    icon: "✣",
    description:
      "Best-in-class observability for your Generative AI applications, LLMs, and agents.",
  },
  {
    title: "Application Observability",
    icon: "◈",
    description:
      "Gain complete visibility into application performance, dependencies, and services.",
  },
  {
    title: "Application Security",
    icon: "⬡",
    description:
      "Protect your applications with continuous security monitoring and intelligent threat detection.",
  },
  {
    title: "Business Observability",
    icon: "◩",
    description:
      "Connect technology performance with business outcomes and deliver better customer experiences.",
  },
  {
    title: "Digital Experience",
    icon: "◉",
    description:
      "Understand every user interaction and improve digital experiences across your applications.",
  },
  {
    title: "Infrastructure Observability",
    icon: "☁",
    description:
      "Monitor your entire infrastructure and optimize performance across your environment.",
  },
  {
    title: "Log Analytics",
    icon: "☷",
    description:
      "Analyze logs in real time to identify issues, gain insights, and resolve problems faster.",
  },
  {
    title: "Software Delivery",
    icon: "⛓",
    description:
      "Accelerate software delivery with visibility into development, deployment, and operations.",
  },
  {
    title: "Threat Observability",
    icon: "⬡",
    description:
      "Identify, investigate, and respond to security threats with complete observability.",
  },
];

const TrustedPartners: React.FC = () => {
  const [activeItem, setActiveItem] = useState(0);

  return (
    <>
      {/* TRUSTED PARTNERS SECTION */}

      <section className="trusted-partners">

        <div className="trusted-top">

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
                <strong>DELL</strong> Technologies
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

        {/* HERO SECTION */}

        <div className="trusted-hero">
          <h1>
            Analyze, automate, and
            <br />
            innovate with the power of AI
          </h1>

          <p>
            Prevent problems, automate workflows, and deliver better,
            <br className="desktop-break" />
            more secure software faster.
          </p>

          <a href="#platform" className="explore-button">
            Explore the platform
          </a>
        </div>

      {/* </section> */}

      {/* PLATFORM EXPLORER SECTION */}

      {/* <section className="platform-explorer" id="platform"> */}

        {/* CENTER BUTTON */}

        {/* <div className="platform-heading">
          <a href="#platform-list" className="platform-main-button">
            Explore the platform
          </a>
        </div> */}

        {/* PLATFORM CONTENT */}

        <div className="platform-content" id="platform-list">

          {/* LEFT SIDE - PLATFORM LIST */}

          <div className="platform-list">

            {platformItems.map((item, index) => (
              <div
                className={`platform-item ${
                  activeItem === index ? "active" : ""
                }`}
                key={item.title}
                onClick={() => setActiveItem(index)}
              >

                <div className="platform-item-heading">

                  <span className="platform-icon">
                    {item.icon}
                  </span>

                  <h3>{item.title}</h3>

                </div>

                {activeItem === index && (
                  <div className="platform-item-details">

                    <p>{item.description}</p>

                    <a
                      href="#customer-stories"
                      className="platform-learn-more"
                    >
                      Learn more <span>→</span>
                    </a>

                  </div>
                )}

              </div>
            ))}

          </div>

          {/* RIGHT SIDE - IMAGE SPACE */}

          <div className="platform-image-area">

            {/* Add your image here */}

            <div className="platform-image-placeholder">
              
                Example:

                <img
                  src="/images/platform-dashboard.png"
                  alt="Platform Dashboard"
                />
             
            </div>

          </div>

        </div>

      </section>
    </>
  );
};

export default TrustedPartners;
