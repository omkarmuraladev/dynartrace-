"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import "../styles/Hero.css";

export default function Hero() {
  return (
    <section className="hero-section">

      {/* LEFT SIDE CONTENT */}
      <div className="hero-content">

        <h1 className="hero-title">
          Observability built
          <br />
          for the age of AI
        </h1>

        <p className="hero-description">
          Turn data into decisions and autonomous actions
          that drive your business forward with the AI-
          powered observability leader.
        </p>

        {/* HERO BUTTONS */}
        <div className="hero-actions">

          <a href="/free-trial" className="hero-trial-button">
            Start free trial
          </a>

          <a href="/demo" className="hero-demo-link">
            Request a demo
            <ArrowRight size={23} />
          </a>

        </div>

      </div>

      {/* RIGHT SIDE DASHBOARD IMAGE */}
      <div className="hero-visual">

        {/* <Image
          src="/images/dynatrace-hero.png"
          alt="AI-powered Dynatrace observability dashboard"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 55vw"
          className="hero-dashboard-image"
        /> */}

      </div>

    </section>
  );
}
