import type { Metadata } from "next";
import LayoutContainer from "@/components/layout/LayoutContainer";
import OverviewSection from "./components/OverviewSection";
import MissionVisionSection from "./components/MissionVisionSection";
// import WhoWeAreSection from "./components/WhoWeAreSection";
// import WhatWeDoSection from "./components/WhatWeDoSection";
import HistorySection from "./components/HistorySection";
// import LeadershipStatsSection from "./components/LeadershipStatsSection";
import CompanyInformationSection from "./components/CompanyInformationSection";
// import MarketInsightsSection from "./components/MarketInsightsSection";
import SectionHeading from "@/components/marketing/SectionHeading";
import BackToTopButton from "@/components/common/BackToTopButton";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.volthub.ph";

export const metadata: Metadata = {
  title: "About VoltHub",
  description: "VoltHub is a DOE-accredited EV charging station provider in the Philippines (No. DOE-EUMB-ANA-20260210003), supplying EV chargers and a charging platform for site owners, plus solar and battery storage.",
  keywords: [
    "about VoltHub",
    "EV charging company Philippines",
    "DOE accredited EV charging provider",
    "clean energy company",
    "energy storage",
    "EV charging",
    "solar energy",
    "renewable energy",
    "VoltHub mission",
    "sustainable energy",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteUrl}/about`,
    siteName: "VoltHub Energy",
    title: "About VoltHub",
    description: "VoltHub is a DOE-accredited EV charging station provider in the Philippines (No. DOE-EUMB-ANA-20260210003), supplying EV chargers and a charging platform for site owners, plus solar and battery storage.",
    images: [
      {
        url: "/HomeBanner/banner1.png",
        width: 1200,
        height: 630,
        alt: "About VoltHub - Clean Energy Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About VoltHub",
    description: "VoltHub is a DOE-accredited EV charging station provider in the Philippines (No. DOE-EUMB-ANA-20260210003), supplying EV chargers and a charging platform for site owners, plus solar and battery storage.",
    images: ["/HomeBanner/banner1.png"],
    creator: "@VoltHubEnergy",
  },
  alternates: {
    canonical: `${siteUrl}/about`,
  },
};

export default function About() {
  return (
    <main className="pt-32 bg-linear-to-b from-gray-50 via-white to-gray-50 min-h-screen">
      <LayoutContainer className="flex flex-1 flex-col gap-6 pb-16 px-4">
        <SectionHeading
          eyebrow="About VoltHub"
          title="Building the blueprint for a cleaner energy economy"
          align="center"
        />

        <div className="flex flex-col gap-6">
          <OverviewSection />
          <MissionVisionSection />
        </div>
             <HistorySection />
        {/* <WhoWeAreSection />
        <WhatWeDoSection /> */}
        {/* <LeadershipStatsSection /> */}
        <CompanyInformationSection />
        {/* <OperationsCarouselSection /> */}
        {/* <MarketInsightsSection /> */}
   
        {/* <PartnershipsSection /> */}
      </LayoutContainer>
      <BackToTopButton />
    </main>
  );
}
