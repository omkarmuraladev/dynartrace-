import AnnouncementBar from "../components/Announcementbar";
import CustomerImpact from "../components/CustomerImpact";
import Hero from "../components/Hero";
import Observelity from "../components/Observelity";
import TrustedPartners from "../components/trustedpartners";
import Unified from "../components/unified";

export default function HomePage() {
  return (
    <>
      <AnnouncementBar />

      <main className="homepage-content">
        <Hero />
        <TrustedPartners />
        <Unified />
        <Observelity />
        <CustomerImpact />
      </main>
    </>
  );
}
