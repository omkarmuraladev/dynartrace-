
import Navbar from "../components/Navbar";
import AnnouncementBar from "../components/Announcementbar";
import Hero from "../components/Hero";
import TrustedPartners from "../components/trustedpartners";
import Footer from "../components/footer";

export default function HomePage() {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Announcement Bar */}
      <AnnouncementBar />

      <main className="homepage-content">
        {/* Hero Section */}
        <Hero />

        {/* Trusted Partners Section */}
        <TrustedPartners />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
