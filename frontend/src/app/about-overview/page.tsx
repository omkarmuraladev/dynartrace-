
import React from "react";
import "../../styles/aboutoverview.css";

const AboutOverview: React.FC = () => {
  return (
    <section className="about-overview">

      {/* HERO SECTION */}
      <div className="about-overview__background">
        <div className="about-overview__content">
          <h1>
            The observability
            <br />
            company for the AI era
          </h1>

          <p>
            Dynatrace enables you to transform complexity into your greatest
            asset and drive your business forward.
          </p>

          <a href="#what-we-do" className="about-overview__button">
            <span>See what we deliver</span>

            <span className="about-overview__play">
              <svg viewBox="0 0 24 24" width="23" height="23">
                <circle cx="12" cy="12" r="11" fill="currentColor" />
                <path d="M10 7.5L16 12L10 16.5V7.5Z" fill="white" />
              </svg>
            </span>
          </a>
        </div>
      </div>

      {/* WHAT WE DO SECTION */}
      <div className="about-overview__what" id="what-we-do">

        <div className="about-overview__what-content">
          <h2>What we do</h2>

          <p>
            Today, every business is a digital business — comprised of
            data, systems, operations, infrastructure, and analytics,
            all expanding in volume and complexity at an unprecedented pace.
          </p>

          <p>
            Our game-changing unified observability platform enables
            you to understand your systems, your data, and your business
            like never before, so you can analyze, automate, and innovate faster.
          </p>

          <a href="#our-values" className="about-overview__explore">
            Explore the Dynatrace platform
          </a>
        </div>

        {/* VIDEO PLACEHOLDER */}
        <div className="about-overview__video">
          <div className="about-overview__video-frame">
            <div className="about-overview__video-play">
              <svg viewBox="0 0 24 24" width="35" height="35">
                <path d="M8 4L20 12L8 20V4Z" fill="currentColor" />
              </svg>
            </div>
          </div>
        </div>

      </div>

      {/* OUR VALUES SECTION */}
      <div className="about-overview__values" id="our-values">

        <div className="about-overview__values-heading">
          <h2>Our values</h2>
          <p>
            Three pillars define, embody, and continuously guide the Dynatrace culture.
          </p>
        </div>

        <div className="about-overview__values-grid">

          {/* VALUE 1 */}
          <div className="about-overview__value-card">
            <div className="about-overview__value-icon">
              <svg viewBox="0 0 48 48" fill="none">
                <path
                  d="M15 21C15 13 19 8 24 8C29 8 33 13 33 21C33 26 29 29 28 33H20C19 29 15 26 15 21Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M20 37H28M21 41H27M24 2V5M8 12L11 15M40 12L37 15M5 25H10M38 25H43M24 17V27M20 22L24 27L28 22"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h3>Innovate with Passion</h3>

            <p>
              We build innovative solutions and creative approaches to our
              business across all functional areas to benefit our constituencies.
              Our passion is fueled by our profound curiosity, inspiration,
              and desire to drive positive change.
            </p>
          </div>

          {/* VALUE 2 */}
          <div className="about-overview__value-card">
            <div className="about-overview__value-icon">
              <svg viewBox="0 0 48 48" fill="none">
                <path
                  d="M5 17L15 10L25 14L35 10L43 16L38 24L34 22L29 28L25 25L21 29L17 25L13 27L5 17Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M15 20L25 29C27 31 30 28 28 26L21 20M21 25L29 32C31 34 34 31 32 29L25 23M28 22L34 27C36 29 39 26 37 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h3>Engage with Purpose</h3>

            <p>
              We aspire to fulfill our mission through a commitment to
              excellence and the delivery of meaningful customer value.
              We collaborate and communicate effectively to reach our
              shared goals and aid our customers in achieving their objectives.
              We foster an environment where every Dynatracer can have an impact.
              We listen with empathy, foster diverse perspectives, and conduct
              ourselves with kindness.
            </p>
          </div>

          {/* VALUE 3 */}
          <div className="about-overview__value-card">
            <div className="about-overview__value-icon">
              <svg viewBox="0 0 48 48" fill="none">
                <path
                  d="M15 5H33V19C33 26 29 30 24 30C19 30 15 26 15 19V5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M15 10H9V17C9 22 12 25 17 25M33 10H39V17C39 22 36 25 31 25M24 30V38M17 42H31M19 38H29V42H19V38Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h3>Win with Integrity</h3>

            <p>
              We deliver results through honesty, transparency, and
              accountability. We compete with tenacity while upholding
              the highest ethical standards and respect for our customers,
              partners, and colleagues. We constantly learn from feedback,
              celebrate with humility, and strive for excellence.
            </p>
          </div>

        </div>
      </div>



      {/* =========================================
          DYNATRACE LIFE SECTION
      ========================================= */}

      <div className="about-overview__culture-row">

        {/* LEFT IMAGE */}
        <div className="about-overview__culture-image about-overview__culture-image--purple">
          <img
            src="/images/dynatrace-life.jpg"
            alt="Dynatrace team working together"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="about-overview__culture-content">

          <h2>#DynatraceLife</h2>

          <p>
            Join our team and get ready to experience our energy for
            innovation and collaboration. We pride ourselves on
            nurturing a supportive environment that embraces a drive
            for pushing boundaries.
          </p>

          <a
            href="#careers"
            className="about-overview__culture-button"
          >
            Explore all jobs
          </a>

        </div>

      </div>


      {/* =========================================
          DYNATRACERS AROUND THE WORLD SECTION
      ========================================= */}

      <div className="about-overview__culture-row about-overview__culture-row--reverse">

        {/* LEFT CONTENT */}
        <div className="about-overview__culture-content">

          <h2>
            Dynatracers
            <br />
            around the world
          </h2>

          <p>
            Our dynamic team spans 50 offices, making software
            perfection a global reality.
          </p>

          <a
            href="#locations"
            className="about-overview__culture-button"
          >
            Our locations
          </a>

        </div>

        {/* RIGHT IMAGE */}
        <div className="about-overview__culture-image about-overview__culture-image--green">
          <img
            src="/images/dynatrace-offices.jpg"
            alt="Dynatrace global office"
          />
        </div>

      </div>


    </section>
  );
};

export default AboutOverview;
