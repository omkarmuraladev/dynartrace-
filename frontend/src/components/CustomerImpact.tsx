
import React from "react";
import "../styles/customerimpact.css";

const CustomerImpact: React.FC = () => {
  return (
    <>
      {/* Customer Impact Section */}
      <section className="customer-impact">
        <div className="customer-impact-container">

          <h2 className="customer-impact-heading">
            The world’s top organizations
            <br />
            deliver impact where it counts
          </h2>

          <p className="customer-impact-description">
            Meet the customers driving better business outcomes with Dynatrace.
          </p>

          <button className="customer-impact-button" type="button">
            Explore customer stories
          </button>

        </div>
      </section>

      {/* Reports Section */}
      <section className="customer-reports">
        <div className="customer-reports-container">

          <div className="reports-grid">

            {/* Report Card 1 */}
            <article className="report-card">

              <div className="report-image report-image-gartner">
                <div className="gartner-glow"></div>

                <h2>
                  A Leader in the 2026 Gartner<sup>®</sup>
                  <br />
                  Magic Quadrant™ for
                  <br />
                  Observability Platforms
                  <br />
                  <span>for the 16th consecutive time</span>
                </h2>
              </div>

              <div className="report-content">

                <span className="report-category">REPORT</span>

                <h3>
                  Dynatrace named a Leader in the
                  2026 Gartner® Magic Quadrant™
                  for Observability Platforms
                </h3>

                <div className="report-link">
                  Read the report <span>→</span>
                </div>

              </div>
            </article>

            {/* Report Card 2 */}
            <article className="report-card">

              <div className="report-image report-image-forrester">
                <h2>
                  FORRESTER<sup>®</sup>
                </h2>
              </div>

              <div className="report-content">

                <span className="report-category">REPORT</span>

                <h3>
                  The Forrester Wave™: Artificial
                  Intelligence for IT Operations
                  (AIOps) report
                </h3>

                <p>
                  See why we earned top scores in the
                  Current Offering and Strategy
                  categories.
                </p>

                <div className="report-link">
                  Download the report <span>→</span>
                </div>

              </div>
            </article>

            {/* Report Card 3 */}
            <article className="report-card">

              <div className="report-image report-image-sre">

                <span className="sre-label">
                  RESEARCH REPORT 2026
                </span>

                <div className="sre-line"></div>

                <h2>
                  The State of SRE and
                  <br />
                  Platform Engineering
                </h2>

              </div>

              <div className="report-content">

                <span className="report-category">REPORT</span>

                <h3>
                  The State of SRE and Platform
                  Engineering 2026
                </h3>

                <div className="report-link">
                  Read the report <span>→</span>
                </div>

              </div>
            </article>

          </div>
        </div>
      </section>

      <section className="get-started-section">
      <div className="get-started-container">

        <div className="get-started-content">
          <h2>Get started with Dynatrace</h2>

          <p>
            Start your 15-day free trial of Dynatrace.
          </p>

          <a
            href="#"
            className="get-started-button"
          >
            Start free trial
          </a>
        </div>

      </div>
    </section>
    </>
  );
};

export default CustomerImpact;
