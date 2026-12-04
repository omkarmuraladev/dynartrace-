
import { Suspense } from "react";

import Navbar from "../components/Navbar";
import AnnouncementBar from "../components/Announcementbar";
import Hero from "../components/Hero";
import TrustedPartners from "../components/trustedpartners";
import Unified from "../components/unified";
import Observelity from "../components/Observelity";
import CustomerImpact from "../components/CustomerImpact";
import Footer from "../components/footer";

import AboutOverview from "./AboutOverview";

// Props for URL parameters
interface HomePageProps {
  searchParams: Promise<{
    page?: string;
  }>;
}

// NEW: Component that reads URL parameters
async function HomePageContent({ searchParams }: HomePageProps) {
  const params = await searchParams;

  // About Overview page
  if (params.page === "about-overview") {
    return (
      <>
        <Navbar />
        {/* <AnnouncementBar /> */}

        <AboutOverview />

        <Footer />
      </>
    );
  }

  // Normal homepage
  return (
    <>
      <Navbar />

      <AnnouncementBar />

      <main className="homepage-content">
        <Hero />
        <TrustedPartners />
        <Unified />
        <Observelity />
        <CustomerImpact />
      </main>

      <Footer />
    </>
  );
}

// NEW: Suspense boundary
export default function HomePage({ searchParams }: HomePageProps) {
  return (
    <Suspense fallback={<div>Loading page...</div>}>
      <HomePageContent searchParams={searchParams} />
    </Suspense>
  );
}
