
import Navbar from "../components/Navbar";
import AnnouncementBar from "../components/Announcementbar";
import Hero from "../components/Hero";
import TrustedPartners from "../components/trustedpartners";
import Unified from "../components/unified";
import Observelity from "../components/Observelity";
import CustomerImpact from "../components/CustomerImpact";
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

        {/* Unified Section */}
        <Unified />

        {/* Observelity Section */}
        <Observelity />

        {/* Customer Impact Section */}
        <CustomerImpact />

      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
