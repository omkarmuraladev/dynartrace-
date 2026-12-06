
import React from "react";
import "../styles/unified.css";

// Technology logos
const technologyLogos = [
  {
    name: "AI",
    image: "/cloud/ai.png",
  },
  {
    name: "Oracle",
    image: "/cloud/oracle.png",
  },
  {
    name: "Microsoft Azure",
    image: "/cloud/azure.png",
  },
  {
    name: "Google Cloud",
    image: "/cloud/google-cloud.png",
  },
  {
    name: "AWS",
    image: "/cloud/aws.png",
  },
  {
    name: "Kubernetes",
    image: "/cloud/kubernetes.png",
  },
  {
    name: "Red Hat",
    image: "/cloud/redhat.png",
  },
  {
    name: "Google",
    image: "/cloud/google.png",
  },
  {
    name: "GitHub",
    image: "/cloud/github.png",
  },
  {
    name: "Prometheus",
    image: "/cloud/prometheus.png",
  },
  {
    name: "Docker",
    image: "/cloud/docker.png",
  },
];

const Unified: React.FC = () => {
  return (
    <section className="unified-main-section">

      {/* =================================
          FIRST SECTION: UNIFIED PLATFORM
      ================================== */}

      <div className="unified-intro-section">

        <div className="unified-intro-container">

          <h1 className="unified-intro-heading">
            The unified platform for all data,
            <br />
            all teams, and all possibilities
          </h1>

          <p className="unified-intro-description">
            See what Dynatrace empowers everyone in your enterprise to do.
          </p>

        </div>

      </div>


      {/* =================================
          SECOND SECTION: TECHNOLOGIES
      ================================== */}

      <div className="unified-integrations-section">

        <div className="unified-integrations-container">

          {/* Integration Heading */}

          <h2 className="unified-integrations-heading">
            INTEGRATE SEAMLESSLY WITH THE CLOUDS AND TECHNOLOGIES YOU RELY ON
          </h2>


          {/* Technology Logos */}

          <div className="unified-technology-row">

            {/* Dynatrace Logo */}

            <div className="unified-dynatrace-logo">
              <img
                src="/cloud/dynatrace.png"
                alt="Dynatrace"
              />
            </div>


            {/* Other Technology Logos */}

            {technologyLogos.map((technology) => (
              <div
                className="unified-technology-card"
                key={technology.name}
                title={technology.name}
              >
                <img
                  src={technology.image}
                  alt={technology.name}
                />
              </div>
            ))}

          </div>


          {/* Explore the Hub Button */}

          <div className="unified-explore-container">

            <a
              href="#hub"
              className="unified-explore-button"
            >
              Explore the Hub
            </a>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Unified;
