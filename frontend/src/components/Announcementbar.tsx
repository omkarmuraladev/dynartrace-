import Link from "next/link";
import "../styles/Announcementbar.css";

const AnnouncementBar = () => {
  return (
    <div className="announcement-bar">
      <div className="announcement-content">
        <p className="announcement-text">
          Dynatrace Perform 2027 | See How the Future Takes Shape in the Agentic Era
        </p>

        <Link href="/perform-2027" className="announcement-link">
          <span>Learn More</span>

          <svg
            width="25"
            height="18"
            viewBox="0 0 25 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M2 9H21M14 2L21 9L14 16"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default AnnouncementBar;