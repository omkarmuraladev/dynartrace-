import Link from "next/link";
import "../styles/footer.css";

const footerColumns = [
  {
    title: "PLATFORM",
    links: [
      "Overview",
      "Pricing",
      "Supported technologies",
      "AI Observability",
      "Application Observability",
      "Infrastructure Observability",
      "Software Delivery",
      "Application Security",
      "Threat Observability",
      "Log Analytics",
      "Digital Experience",
      "AIOps",
      "Full stack",
      "Dynartrace Intelligence",
      "Open ecosystem",
      "AppEngine",
      "AutomationEngine",
      "Business Observability",
    ],
  },
  {
    title: "SOLUTIONS",
    links: [
      "Overview",
      "Application monitoring",
      "Cloud monitoring",
      "Cloud operations",
      "Container monitoring",
      "DevOps",
      "Log Management",
      "Microservices",
      "Observability",
      "Site Reliability Engineering",
    ],
  },
  {
    title: "RESOURCES",
    links: [
      "Overview",
      "Blog",
      "Customer stories",
      "Free trial",
      "Playground",
      "Request demo",
      "Podcasts",
      "Webinars",
      "Glossary",
      "2026 Gartner MQ for Observability Platforms",
      "2026 Gartner MQ for Observability Pipelines",
      "CI/CD Process: Understanding continuous...",
      "What is Kubernetes? K8s explained",
    ],
  },
  {
    title: "SERVICES & SUPPORT",
    links: [
      "Overview",
      "Success and Support",
      "Dynartrace Hub",
      "Professional Services",
      "University",
      "Support Portal",
      "Product news",
      "Documentation",
      "Community",
    ],
  },
  {
    title: "ABOUT",
    links: [
      "Overview",
      "Leadership",
      "Investor Relations",
      "News",
      "Media kit",
      "Events",
      "Careers",
      "Partners",
      "Locations",
      "ESG",
      "Contact us",
      "Privacy Notice",
      "Legal disclosure",
    ],
  },
];

const bottomLinks = [
  "Trust Center",
  "Dynartrace status",
  "Terms of use",
  "Support Policy",
  "Sitemap",
  "Cookies",
];

export default function Footer() {
  return (
    <footer className="site-footer">

      {/* Main Footer Columns */}
      <div className="footer-main">

        {footerColumns.map((column) => (
          <div className="footer-column" key={column.title}>

            <h3 className="footer-heading">
              {column.title}
            </h3>

            <ul className="footer-list">

            {/* special links */}

              {column.links.map((link) => (
                <li key={link}>
                  {column.title === "ABOUT" && link === "Overview" ? (
                    <Link href="/about-overview" className="footer-link">
                      {link}
                    </Link>
                  ) : (
                    <a href="#" className="footer-link">
                      {link}
                    </a>
                  )}
                </li>
              ))}
              
            </ul>

          </div>
        ))}

      </div>

      {/* Footer Divider */}
      <div className="footer-divider"></div>

      {/* Footer Bottom */}
      <div className="footer-bottom">

        <div className="footer-bottom-left">

          <div className="footer-legal-links">
            {bottomLinks.map((link) => (
              <a href="#" key={link} className="footer-link">
                {link}
              </a>
            ))}
          </div>

          <a href="#" className="footer-link privacy-choice">
            Your Privacy Choices
            <span className="privacy-icon">✓</span>
          </a>

        </div>

        {/* Social Media */}
        <div className="footer-social">

          <a href="https://facebook.com" aria-label="Facebook"
            target="_blank" rel="noreferrer">
            f
          </a>

          <a href="https://x.com" aria-label="X"
            target="_blank" rel="noreferrer">
            𝕏
          </a>

          <a href="https://instagram.com" aria-label="Instagram"
            target="_blank" rel="noreferrer">
            ◎
          </a>

          <a href="https://linkedin.com" aria-label="LinkedIn"
            target="_blank" rel="noreferrer">
            in
          </a>

          <a href="https://youtube.com" aria-label="YouTube"
            target="_blank" rel="noreferrer">
            ▶
          </a>

        </div>

      </div>

      {/* Copyright */}
      <div className="footer-copyright">
        © 2026 Dynartrace. All rights reserv      ed.
      </div>

    </footer>
  );
}
